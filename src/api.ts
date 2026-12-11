/*
 * Types for jsclass scripts. Shipped to `<configDir>/jsclasses/jsclasses.d.ts`
 * as `declare module "jsclasses"` so scripts can `import type { JsClass } from "jsclasses"`.
 */
import type { App, MarkdownPostProcessorContext, MarkdownView, TFile } from "obsidian";
import type { EditorView } from "@codemirror/view";

export interface PluginApis {
	/** Dataview's API (`dv`-like), if Dataview is installed and enabled. */
	readonly dataview: any | undefined;
	/** JS Engine's API, if JS Engine is installed and enabled. */
	readonly jsEngine: any | undefined;
	/** Any other plugin instance by id. */
	get(id: string): any | undefined;
}

export interface JsClassContext {
	app: App;
	/** The `obsidian` module (same as `require("obsidian")`). */
	obsidian: typeof import("obsidian");
	/** The note being shown, when known. */
	file: TFile | null;
	/** The note's properties. */
	frontmatter: Record<string, any> | undefined;
	plugins: PluginApis;
	/**
	 * Cache a value for the current version of the document.
	 * Recomputed automatically when the note's text changes.
	 */
	memo<T>(key: string, compute: () => T): T;
	/** Full note text (memoised). */
	text(): string;
	/** Note text split into lines, 0-based, frontmatter included (memoised). */
	lines(): string[];
}

export interface LineInfo {
	/** 0-based line number in the note, frontmatter included. */
	number: number;
	text: string;
}

export interface EditorContext extends JsClassContext {
	view: EditorView;
}

export interface RenderContext extends JsClassContext {
	sourcePath: string;
	/** Lines this rendered block came from (0-based), or null for embeds etc. */
	section: { lineStart: number; lineEnd: number } | null;
	markdownContext: MarkdownPostProcessorContext;
}

export interface OpenContext extends JsClassContext {
	view: MarkdownView;
	/** The view's content element — a good place to attach extra DOM. */
	containerEl: HTMLElement;
	/** Register cleanup to run when the note closes or the script reloads. */
	register(cleanup: () => void): void;
}

export interface JsClass {
	/**
	 * CSS added to the page while the script is loaded. Notes using the script
	 * also get its name as a class on their view (like `cssclasses`), so scope
	 * rules with `.<name>`.
	 */
	css?: string | (() => string);
	/**
	 * Live Preview / source mode: return CSS class(es) to put on a line's `.cm-line`.
	 * Called for visible lines only, so keep it cheap — use `ctx.memo` for whole-note work.
	 */
	lineClass?(line: LineInfo, ctx: EditorContext): string | string[] | null | undefined | void;
	/** Reading view: called for each rendered block of the note. */
	render?(el: HTMLElement, ctx: RenderContext): void;
	/** Called when a note using this class is opened. Return a cleanup function, or use `ctx.register`. */
	onOpen?(ctx: OpenContext): void | (() => void);
}
