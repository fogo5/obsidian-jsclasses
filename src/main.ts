/*
 * JS Classes — like `cssclasses`, but for scripts.
 *
 *   ---
 *   jsclasses: starfall
 *   ---
 *
 * loads `<configDir>/jsclasses/starfall.ts` (or `.js`) and lets it hook into
 * that note: Live Preview line classes, reading-view rendering, and
 * open/close lifecycle.
 */
import * as obsidian from "obsidian";
import {
	App,
	MarkdownPostProcessorContext,
	MarkdownView,
	Notice,
	Plugin,
	TFile,
	debounce,
	editorInfoField,
	normalizePath,
} from "obsidian";
import * as cmView from "@codemirror/view";
import * as cmState from "@codemirror/state";
import { Decoration, DecorationSet, EditorView, ViewPlugin, ViewUpdate } from "@codemirror/view";
import { RangeSetBuilder, StateEffect, Text } from "@codemirror/state";
import { transform } from "sucrase";
import type { EditorContext, JsClass, JsClassContext, OpenContext, RenderContext } from "./api";
import { DEFAULT_SETTINGS, JsClassesSettingTab, JsClassesSettings } from "./settings";

const PROPERTY_NAMES = ["jsclasses", "jsclass"];
const NAME_RE = /^[\w-]+$/;
const EXTENSIONS = [".ts", ".js"];

const refreshEffect = StateEffect.define<null>();

/* ─────────────────────────── memo store ─────────────────────────── */

/** Per-document caches. Keyed by an object (CM `Text`) or by the raw text string. */
class MemoStore {
	private byObject = new WeakMap<object, Map<string, unknown>>();
	private byString = new Map<string, Map<string, unknown>>();

	forKey(key: object | string): Map<string, unknown> {
		if (typeof key !== "string") {
			let m = this.byObject.get(key);
			if (!m) this.byObject.set(key, (m = new Map()));
			return m;
		}
		let m = this.byString.get(key);
		if (m) {
			// refresh LRU position
			this.byString.delete(key);
			this.byString.set(key, m);
			return m;
		}
		m = new Map();
		this.byString.set(key, m);
		while (this.byString.size > 8) this.byString.delete(this.byString.keys().next().value as string);
		return m;
	}

	clear() {
		this.byObject = new WeakMap();
		this.byString.clear();
	}
}

/* ─────────────────────────── script host ─────────────────────────── */

class ScriptHost {
	private modules = new Map<string, JsClass | null>();
	/** Every script in the folder, by name */
	readonly sources = new Map<string, { path: string; code: string }>();
	/** Last error per script, for the settings tab */
	readonly errors = new Map<string, string>();
	private reported = new Set<string>();
	private moduleCache = new Map<string, any>();
	private loaded = false;
	/** Each loaded script's CSS, by name */
	private styles = new Map<string, string>();
	/** Documents the CSS is added to: the app, plus editor iframes (canvas nodes) and popout windows */
	private styleDocs = new Set<Document>([document]);
	generation = 0;

	constructor(private plugin: JsClassesPlugin) {}

	get dir() {
		return normalizePath(this.plugin.app.vault.configDir + "/jsclasses");
	}

	/** Read every script in the folder into memory, so `require("./x")` can be synchronous. */
	async loadAll() {
		const adapter = this.plugin.app.vault.adapter;
		this.removeStyles();
		this.modules.clear();
		this.moduleCache.clear();
		this.sources.clear();
		this.reported.clear();
		this.errors.clear();
		this.generation++;

		if (!(await adapter.exists(this.dir))) {
			await adapter.mkdir(this.dir);
		}
		const listing = await adapter.list(this.dir);
		for (const path of listing.files) {
			const file = path.split("/").pop()!;
			if (file.endsWith(".d.ts")) continue;
			const ext = EXTENSIONS.find((e) => file.endsWith(e));
			if (!ext) continue;
			const name = file.slice(0, -ext.length);
			// .ts wins over .js when both exist
			if (this.sources.has(name) && ext === ".js") continue;
			this.sources.set(name, { path, code: await adapter.read(path) });
		}
		this.loaded = true;
	}

	get(name: string): JsClass | null {
		// notes can render before the folder is read; they are re-rendered once it is
		if (!this.loaded || !NAME_RE.test(name)) return null;
		if (this.plugin.settings.disabled.includes(name)) return null;
		if (this.modules.has(name)) return this.modules.get(name)!;
		this.modules.set(name, null); // guards against require cycles
		const mod = this.evaluate(name);
		const cls = mod ? ((mod.default ?? mod) as JsClass) : null;
		this.modules.set(name, cls);
		if (cls?.css) this.injectStyle(name, cls);
		return cls;
	}

	/** A script's `css` is added to the page once, while the script is loaded. */
	private injectStyle(name: string, cls: JsClass) {
		const css = this.call(name, "css", () => (typeof cls.css === "function" ? cls.css() : cls.css));
		if (!css) return;
		this.styles.set(name, css);
		for (const doc of this.liveDocs()) this.addStyle(doc, name, css);
	}

	private addStyle(doc: Document, name: string, css: string) {
		const id = `jsclasses-${name}`;
		let el = doc.getElementById(id) as HTMLStyleElement | null;
		if (!el) {
			el = doc.createElement("style");
			el.id = id;
			doc.head.appendChild(el);
		}
		if (el.textContent !== css) el.textContent = css;
	}

	private liveDocs(): Document[] {
		for (const doc of this.styleDocs) if (!doc.defaultView) this.styleDocs.delete(doc);
		return [...this.styleDocs];
	}

	/**
	 * Make sure a document has the loaded scripts' CSS. Obsidian copies the
	 * app's styles into an editor iframe only when it creates it, so CSS added
	 * later has to be added there too.
	 */
	ensureStylesIn(doc: Document) {
		if (this.styleDocs.has(doc)) return;
		this.styleDocs.add(doc);
		for (const [name, css] of this.styles) this.addStyle(doc, name, css);
	}

	/** Names of the scripts that are currently loaded */
	loadedNames(): string[] {
		return [...this.modules.entries()].filter(([, m]) => m).map(([n]) => n);
	}

	removeStyles() {
		for (const doc of this.liveDocs()) for (const name of this.styles.keys()) doc.getElementById(`jsclasses-${name}`)?.remove();
		this.styles.clear();
	}

	private evaluate(name: string): any {
		if (this.moduleCache.has(name)) return this.moduleCache.get(name);
		const src = this.sources.get(name);
		if (!src) {
			this.report(name, `No script named "${name}" in ${this.dir}`);
			return null;
		}
		try {
			const transforms: ("typescript" | "imports")[] = src.path.endsWith(".ts")
				? ["typescript", "imports"]
				: ["imports"];
			const { code } = transform(src.code, { transforms, filePath: src.path });
			const module = { exports: {} as any };
			this.moduleCache.set(name, module.exports);
			const fn = new Function("exports", "require", "module", `${code}\n//# sourceURL=jsclasses/${name}`);
			fn(module.exports, (id: string) => this.require(id, name), module);
			this.moduleCache.set(name, module.exports);
			return module.exports;
		} catch (e) {
			this.moduleCache.delete(name);
			this.report(name, `Failed to load "${name}": ${(e as Error).message}`, e);
			return null;
		}
	}

	private require(id: string, from: string): any {
		switch (id) {
			case "obsidian":
				return obsidian;
			case "@codemirror/view":
				return cmView;
			case "@codemirror/state":
				return cmState;
			case "jsclasses":
				return {}; // type-only module
		}
		const m = id.match(/^\.\/([\w-]+)(\.ts|\.js)?$/);
		if (m) {
			const mod = this.evaluate(m[1]);
			if (mod) return mod;
		}
		throw new Error(`jsclasses/${from}: cannot require "${id}" (only obsidian, @codemirror/view, @codemirror/state and ./siblings)`);
	}

	/** Log an error once per script per load, with a Notice. */
	report(name: string, message: string, error?: unknown) {
		const key = name + "|" + message;
		if (this.reported.has(key)) return;
		this.reported.add(key);
		this.errors.set(name, message);
		console.error(`[jsclasses] ${message}`, error ?? "");
		new Notice(`JS Classes: ${message}`, 8000);
	}

	call<T>(name: string, label: string, fn: () => T): T | undefined {
		try {
			return fn();
		} catch (e) {
			this.report(name, `${name}.${label} threw: ${(e as Error).message}`, e);
			return undefined;
		}
	}
}

/* ─────────────────────────── plugin ─────────────────────────── */

interface OpenState {
	key: string;
	cleanups: (() => void)[];
}

export default class JsClassesPlugin extends Plugin {
	settings: JsClassesSettings = { ...DEFAULT_SETTINGS };
	host = new ScriptHost(this);
	private settingTab?: JsClassesSettingTab;
	memo = new MemoStore();
	private open = new Map<MarkdownView, OpenState>();

	async onload() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
		this.settingTab = new JsClassesSettingTab(this.app, this);
		this.addSettingTab(this.settingTab);

		this.app.workspace.onLayoutReady(async () => {
			await this.host.loadAll();
			this.refreshAll();
		});

		/* Live Preview / source mode */
		const plugin = this;
		this.registerEditorExtension(
			ViewPlugin.fromClass(
				class {
					decorations: DecorationSet = Decoration.none;
					lineClasses = new Map<number, string[]>();
					constructor(view: EditorView) {
						this.rebuild(view);
					}
					update(u: ViewUpdate) {
						const forced = u.transactions.some((t) => t.effects.some((e) => e.is(refreshEffect)));
						if (forced || u.docChanged || u.viewportChanged) this.rebuild(u.view);
						// any update may redraw block widgets, so re-tag after every one
						this.scheduleTagging(u.view);
					}
					rebuild(view: EditorView) {
						this.lineClasses = plugin.computeLineClasses(view);
						this.decorations = plugin.lineDecorations(view, this.lineClasses);
						this.scheduleTagging(view);
					}
					scheduleTagging(view: EditorView) {
						view.requestMeasure({
							key: this,
							read: () => null,
							write: () => {
								plugin.tagLineElements(view, this.lineClasses);
								if (view.dom.ownerDocument !== document) plugin.host.ensureStylesIn(view.dom.ownerDocument);
								// like cssclasses: the script names go on the editor's view, also inside canvas nodes
								const file = view.state.field(editorInfoField, false)?.file ?? null;
								plugin.syncViewClasses(view.dom.closest<HTMLElement>(".markdown-source-view"), plugin.classesForFile(file));
							},
						});
					}
				},
				{ decorations: (v) => v.decorations },
			),
		);

		/* Reading view */
		this.registerMarkdownPostProcessor((el, ctx) => this.renderSection(el, ctx));

		/* Lifecycle + refresh triggers */
		const sync = debounce(() => this.syncOpenViews(), 50, true);
		this.registerEvent(this.app.workspace.on("layout-change", sync));
		this.registerEvent(this.app.workspace.on("file-open", sync));
		this.registerEvent(
			this.app.metadataCache.on("changed", (file) => {
				this.refreshFile(file);
			}),
		);

		/* Hot reload when a script in the folder is saved (desktop) */
		const reload = debounce(() => this.reload(), 300, true);
		this.registerEvent(
			(this.app.vault as any).on("raw", (path: string) => {
				if (path.startsWith(this.host.dir + "/")) reload();
			}),
		);

		this.addCommand({
			id: "reload",
			name: "Reload scripts",
			callback: () => this.reload(true),
		});
	}

	onunload() {
		for (const state of this.open.values()) this.runCleanups(state);
		this.open.clear();
		this.host.removeStyles();
	}

	async reload(announce = false) {
		const wasLoaded = this.host.loadedNames();
		await this.host.loadAll();
		for (const name of wasLoaded) this.host.get(name);
		this.memo.clear();
		for (const state of this.open.values()) this.runCleanups(state);
		this.open.clear();
		this.refreshAll();
		if (announce) new Notice("JS Classes: scripts reloaded");
		// keep the settings tab in step if it's showing
		if (this.settingTab?.containerEl.isShown()) this.settingTab.display();
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}

	/** How many notes name each script in their properties (switched off or not). */
	usageCounts(): Map<string, number> {
		const counts = new Map<string, number>();
		for (const file of this.app.vault.getMarkdownFiles()) {
			const fm = this.app.metadataCache.getFileCache(file)?.frontmatter;
			for (const name of this.classesFor(fm, true)) counts.set(name, (counts.get(name) ?? 0) + 1);
		}
		return counts;
	}

	/* ── which scripts does a note want? ── */

	/** Script names a note asks for; switched-off scripts are left out unless `includeDisabled`. */
	classesFor(frontmatter: any, includeDisabled = false): string[] {
		if (!frontmatter) return [];
		const out: string[] = [];
		for (const key of PROPERTY_NAMES) {
			const v = frontmatter[key];
			const list = Array.isArray(v) ? v : typeof v === "string" ? v.split(/[\s,]+/) : [];
			for (const item of list) {
				const name = String(item ?? "").trim();
				if (name && !out.includes(name)) out.push(name);
			}
		}
		return includeDisabled ? out : out.filter((n) => !this.settings.disabled.includes(n));
	}

	classesForFile(file: TFile | null | undefined): string[] {
		if (!file) return [];
		return this.classesFor(this.app.metadataCache.getFileCache(file)?.frontmatter);
	}

	/* ── shared context ── */

	private baseContext(file: TFile | null, frontmatter: any, docKey: object | string, getText: () => string): JsClassContext {
		const app = this.app;
		const store = this.memo.forKey(docKey);
		const memo = <T>(key: string, compute: () => T): T => {
			if (!store.has(key)) store.set(key, compute());
			return store.get(key) as T;
		};
		return {
			app,
			obsidian,
			file,
			frontmatter: frontmatter ?? undefined,
			plugins: pluginApis(app),
			memo,
			text: () => memo("__text", getText),
			lines: () => memo("__lines", () => getText().split("\n")),
		};
	}

	/* ── Live Preview ── */

	/** Ask each script for the classes of every visible line. 0-based line number → classes. */
	computeLineClasses(view: EditorView): Map<number, string[]> {
		const result = new Map<number, string[]>();
		const info = view.state.field(editorInfoField, false);
		const file = info?.file ?? null;
		const names = this.classesForFile(file);
		if (!names.length) return result;

		const scripts = names
			.map((n) => [n, this.host.get(n)] as const)
			.filter(([, s]) => s && typeof s.lineClass === "function") as [string, JsClass][];
		if (!scripts.length) return result;

		const doc: Text = view.state.doc;
		const fm = file ? this.app.metadataCache.getFileCache(file)?.frontmatter : undefined;
		const ctx: EditorContext = { ...this.baseContext(file, fm, doc, () => doc.toString()), view };

		for (const { from, to } of view.visibleRanges) {
			let pos = from;
			while (pos <= to) {
				const line = doc.lineAt(pos);
				const n = line.number - 1;
				if (!result.has(n)) {
					const classes: string[] = [];
					for (const [name, script] of scripts) {
						const res = this.host.call(name, "lineClass", () => script.lineClass!({ number: n, text: line.text }, ctx));
						if (res) classes.push(...(Array.isArray(res) ? res : [res]));
					}
					if (classes.length) result.set(n, classes);
				}
				pos = line.to + 1;
			}
		}
		return result;
	}

	/** Line decorations: covers ordinary editor lines. */
	lineDecorations(view: EditorView, lineClasses: Map<number, string[]>): DecorationSet {
		if (!lineClasses.size) return Decoration.none;
		const builder = new RangeSetBuilder<Decoration>();
		const doc = view.state.doc;
		for (const n of [...lineClasses.keys()].sort((x, y) => x - y)) {
			if (n + 1 > doc.lines) continue;
			builder.add(doc.line(n + 1).from, doc.line(n + 1).from, Decoration.line({ class: lineClasses.get(n)!.join(" ") }));
		}
		return builder.finish();
	}

	/**
	 * Direct DOM tagging: covers lines Obsidian replaces with its own element
	 * (dividers, embeds, …), which line decorations never reach.
	 */
	tagLineElements(view: EditorView, lineClasses: Map<number, string[]>) {
		const doc = view.state.doc;
		for (const el of Array.from(view.contentDOM.children)) {
			if (!(el instanceof HTMLElement)) continue;
			const had = (el.dataset.jsclasses ?? "").split(" ").filter(Boolean);
			let want: string[] = [];
			if (lineClasses.size) {
				let pos: number;
				try {
					pos = view.posAtDOM(el);
				} catch {
					continue;
				}
				if (pos < 0 || pos > doc.length) continue;
				want = lineClasses.get(doc.lineAt(pos).number - 1) ?? [];
			}
			if (!had.length && !want.length) continue;
			for (const c of had) if (!want.includes(c)) el.classList.remove(c);
			for (const c of want) el.classList.add(c);
			if (want.length) el.dataset.jsclasses = want.join(" ");
			else delete el.dataset.jsclasses;
		}
	}

	/* ── classes on embedded views (canvas nodes, embeds, hover previews) ── */

	/**
	 * Put the script names on a rendered view as classes, where Obsidian puts
	 * `cssclasses`, so CSS like `.markdown-preview-view.parchment` or
	 * `.canvas-node:has(.parchment)` keeps working. Classes this added are
	 * remembered on the element, so they can be taken off again.
	 */
	syncViewClasses(host: HTMLElement | null, names: string[]) {
		if (!host) return;
		const had = (host.dataset.jsclassesView ?? "").split(" ").filter(Boolean);
		if (!had.length && !names.length) return;
		for (const n of had) if (!names.includes(n)) host.classList.remove(n);
		for (const n of names) host.classList.add(n);
		if (names.length) host.dataset.jsclassesView = names.join(" ");
		else delete host.dataset.jsclassesView;
	}

	/** Post-processors run before the section is in the page, so wait for it briefly. */
	private classPreviewOnceAttached(el: HTMLElement, names: string[], tries = 0) {
		const host = el.closest<HTMLElement>(".markdown-preview-view");
		if (host) {
			this.syncViewClasses(host, names);
			if (names.length && host.ownerDocument !== document) this.host.ensureStylesIn(host.ownerDocument);
		}
		else if (tries < 20) requestAnimationFrame(() => this.classPreviewOnceAttached(el, names, tries + 1));
	}

	/* ── Reading view ── */

	renderSection(el: HTMLElement, ctx: MarkdownPostProcessorContext) {
		const file = this.app.vault.getFileByPath(ctx.sourcePath);
		const fm = ctx.frontmatter ?? (file ? this.app.metadataCache.getFileCache(file)?.frontmatter : undefined);
		const names = this.classesFor(fm);
		this.classPreviewOnceAttached(el, names);
		if (!names.length) return;

		const info = ctx.getSectionInfo(el);
		const text = info?.text;
		const base = this.baseContext(file, fm, text ?? "", () => text ?? "");
		const rctx: RenderContext = {
			...base,
			sourcePath: ctx.sourcePath,
			section: info ? { lineStart: info.lineStart, lineEnd: info.lineEnd } : null,
			markdownContext: ctx,
		};
		for (const name of names) {
			const script = this.host.get(name);
			if (script?.render) this.host.call(name, "render", () => script.render!(el, rctx));
		}
	}

	/* ── open / close lifecycle ── */

	private markdownViews(): MarkdownView[] {
		return this.app.workspace
			.getLeavesOfType("markdown")
			.map((l) => l.view)
			.filter((v): v is MarkdownView => v instanceof MarkdownView);
	}

	private runCleanups(state: OpenState) {
		for (const c of state.cleanups) {
			try {
				c();
			} catch (e) {
				console.error("[jsclasses] cleanup threw", e);
			}
		}
		state.cleanups = [];
	}

	syncOpenViews() {
		const views = new Set(this.markdownViews());
		for (const [view, state] of this.open) {
			if (!views.has(view)) {
				this.runCleanups(state);
				this.open.delete(view);
			}
		}
		for (const view of views) {
			const file = view.file;
			const names = this.classesForFile(file);
			const key = `${file?.path}|${names.join(",")}|${this.host.generation}`;
			const prev = this.open.get(view);
			if (prev?.key === key) continue;
			if (prev) this.runCleanups(prev);

			const state: OpenState = { key, cleanups: [] };
			this.open.set(view, state);

			// like cssclasses: the names become classes on the note's view
			const root = view.containerEl;
			root.addClasses(names);
			state.cleanups.push(() => root.removeClasses(names));

			for (const name of names) {
				const script = this.host.get(name);
				if (!script?.onOpen) continue;
				const fm = file ? this.app.metadataCache.getFileCache(file)?.frontmatter : undefined;
				const octx: OpenContext = {
					...this.baseContext(file, fm, view, () => view.getViewData()),
					view,
					containerEl: view.contentEl,
					register: (fn) => state.cleanups.push(fn),
				};
				const res = this.host.call(name, "onOpen", () => script.onOpen!(octx));
				if (typeof res === "function") state.cleanups.push(res);
			}
		}
	}

	/* ── refreshing ── */

	refreshFile(file: TFile) {
		for (const view of this.markdownViews()) {
			if (view.file?.path !== file.path) continue;
			this.refreshView(view);
		}
		this.syncOpenViews();
	}

	refreshAll() {
		for (const view of this.markdownViews()) this.refreshView(view);
		this.syncOpenViews();
	}

	private refreshView(view: MarkdownView) {
		const cm = (view.editor as any)?.cm as EditorView | undefined;
		cm?.dispatch({ effects: refreshEffect.of(null) });
		// reading view only re-runs post-processors on changed sections, so force a full pass
		if (view.getMode() === "preview") view.previewMode?.rerender(true);
	}
}

function pluginApis(app: App) {
	const plugins = (app as any).plugins;
	return {
		get dataview() {
			return plugins?.plugins?.["dataview"]?.api;
		},
		get jsEngine() {
			return plugins?.plugins?.["js-engine"]?.api;
		},
		get(id: string) {
			return plugins?.plugins?.[id];
		},
	};
}
