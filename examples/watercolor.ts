/*
 * ✦ watercolor ✦ — paint a note's images as watercolour washes.
 *
 * Use in a note:     jsclasses: watercolor
 * Works with any theme, e.g.   jsclasses: [parchment, watercolor]
 *
 * Each image gets:
 *   • a ragged, feathered edge with mottled patches where the paint thinned out
 *   • a darker rim just inside the edge, where pigment pools as a wash dries
 *   • fine paper grain
 *   • on light "paper" themes, the image soaks into the page (multiply blend),
 *     so its whites become the parchment
 *
 * The edge is seeded from the image's file name (the same image always gets the
 * same edge) and sized to how big the image is shown. Images are picked up as
 * they appear (scrolling, masonry grids, embeds), in Live Preview and reading view.
 *
 * Tweak the look in SETTINGS.
 */
import type { JsClass } from "jsclasses";

const SETTINGS = {
	/** Width of the soft edge, as a fraction of the image's shorter side */
	edge: 0.07,
	/** How many big wobbles run along the edge (higher = more, smaller blobs) */
	wobbles: 4.5,
	/** Size of the ragged fibres along the edge, per pixel */
	fibres: 0.07,
	/** Darkness of the pigment rim, 0 = none, 1 = strong */
	rim: 0.55,
	/** Width of the pigment rim, as a fraction of the edge */
	rimWidth: 0.18,
	/** Strength of the paper grain, 0 = none */
	grain: 0.07,
	/** Soak into the page (multiply blend) when the note uses one of these light themes */
	paperThemes: ["parchment", "cartographer", "field-journal", "decree", "elven"],
	/** …or when Obsidian is in light mode */
	paperInLightMode: true,
	/** Images smaller than this (px) are left alone: icons, emoji, … */
	minSize: 64,
	/** Images inside these are left alone */
	skip: ".banner-image, .metadata-side-image, .metadata-container, .callout-icon, .pretty-properties, .cm-widgetBuffer",
};

const MARK = "jscWatercolor";
const SVG_NS = "http://www.w3.org/2000/svg";
const r2 = (v: number) => Math.round(v * 100) / 100;

function hash(s: string): number {
	let h = 2166136261;
	for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
	return (h >>> 0) % 9973;
}

/* ── shared <svg> holding one filter per (size, seed) ── */

let defs: SVGSVGElement | null = null;
let users = 0;
const made = new Set<string>();

function filterFor(w: number, h: number, seed: number): string {
	const id = `jsc-wc-${w}x${h}-${seed}`;
	if (made.has(id)) return id;
	if (!defs) {
		defs = document.createElementNS(SVG_NS, "svg");
		defs.setAttribute("aria-hidden", "true");
		defs.setAttribute("style", "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none");
		document.body.appendChild(defs);
	}
	const S = SETTINGS;
	const m = r2(S.edge * Math.min(w, h)); // edge width in px
	const wobble = r2(S.wobbles / ((w + h) / 2));
	const g = S.grain;
	const f = document.createElementNS(SVG_NS, "filter");
	f.id = id;
	f.setAttribute("x", "0");
	f.setAttribute("y", "0");
	f.setAttribute("width", "1");
	f.setAttribute("height", "1");
	f.setAttribute("color-interpolation-filters", "sRGB");
	f.innerHTML =
		// noise: big lazy wobbles, fine fibres, paper grain
		`<feTurbulence type='fractalNoise' baseFrequency='${wobble}' numOctaves='3' seed='${seed}' result='big'/>` +
		`<feTurbulence type='fractalNoise' baseFrequency='${S.fibres}' numOctaves='2' seed='${seed + 7}' result='fine'/>` +
		`<feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='1' seed='${seed + 13}' result='grainNoise'/>` +
		// the wash's shape: shrink the image's outline, warp it, fray it, feather it, mottle the feathered band
		`<feMorphology in='SourceAlpha' operator='erode' radius='${m}' result='inset'/>` +
		`<feDisplacementMap in='inset' in2='big' scale='${r2(m * 1.6)}' xChannelSelector='R' yChannelSelector='G' result='warped'/>` +
		`<feDisplacementMap in='warped' in2='fine' scale='${r2(Math.min(m * 0.5, 10))}' xChannelSelector='B' yChannelSelector='R' result='frayed'/>` +
		`<feGaussianBlur in='frayed' stdDeviation='${r2(m * 0.45)}' result='soft'/>` +
		`<feComposite in='soft' in2='big' operator='arithmetic' k2='2.2' k3='1.3' k4='-1.55' result='wash'/>` +
		// pigment rim: where the wash is solid but its blurred self isn't, i.e. just inside the edge
		`<feGaussianBlur in='wash' stdDeviation='${r2(Math.max(m * S.rimWidth, 1.5))}' result='washBlur'/>` +
		`<feComposite in='wash' in2='washBlur' operator='arithmetic' k2='3' k3='-3' result='rimBand'/>` +
		`<feComponentTransfer in='SourceGraphic' result='dark'>` +
		`<feFuncR type='linear' slope='${r2(1 - S.rim)}'/><feFuncG type='linear' slope='${r2(1 - S.rim)}'/><feFuncB type='linear' slope='${r2(1 - S.rim * 0.85)}'/>` +
		`</feComponentTransfer>` +
		`<feComposite in='dark' in2='rimBand' operator='in' result='rimPaint'/>` +
		`<feComposite in='rimPaint' in2='SourceGraphic' operator='over' result='pooled'/>` +
		// paper grain: a faint grey speckle multiplied in
		`<feColorMatrix in='grainNoise' type='matrix' values='` +
		`${-2 * g} 0 0 0 ${r2(1 + g)}  ${-2 * g} 0 0 0 ${r2(1 + g)}  ${-2 * g} 0 0 0 ${r2(1 + g)}  0 0 0 0 1' result='grain'/>` +
		`<feBlend in='pooled' in2='grain' mode='multiply' result='grained'/>` +
		// cut out the wash
		`<feComposite in='grained' in2='wash' operator='in'/>`;
	defs.appendChild(f);
	made.add(id);
	return id;
}

function dropFilters() {
	defs?.remove();
	defs = null;
	made.clear();
}

/* ── painting images ── */

function paint(img: HTMLImageElement, paper: boolean) {
	if (img.closest(SETTINGS.skip)) return;
	const apply = () => {
		const box = img.getBoundingClientRect();
		if (!box.width || !box.height || Math.min(box.width, box.height) < SETTINGS.minSize) return;
		// bucket sizes so near-identical images share a filter
		const w = Math.round(box.width / 8) * 8, h = Math.round(box.height / 8) * 8;
		const name = (img.getAttribute("src") ?? "").split("?")[0].split("/").pop() ?? "";
		const id = filterFor(w, h, hash(name));
		if (img.dataset[MARK] === id) return;
		img.dataset[MARK] = id;
		img.style.setProperty("filter", `url(#${id})`);
		if (paper) img.style.setProperty("mix-blend-mode", "multiply");
	};
	if (img.complete && img.naturalWidth) apply();
	else img.addEventListener("load", apply, { once: true });
}

function unpaint(img: HTMLElement) {
	if (!(MARK in img.dataset)) return;
	delete img.dataset[MARK];
	img.style.removeProperty("filter");
	img.style.removeProperty("mix-blend-mode");
}

export default {
	// Obsidian's embed blocks use paint containment, which cuts images off from
	// the page behind them; lift it where watercolour images live so they can soak in.
	css: `
.watercolor .markdown-source-view.mod-cm6 .cm-content > [contenteditable="false"]:has(img[data-jsc-watercolor]),
.watercolor .markdown-preview-view .markdown-preview-sizer > div:has(img[data-jsc-watercolor]),
.watercolor .internal-embed:has(img[data-jsc-watercolor]) {
	contain: none !important;
	isolation: auto !important;
}
`,

	onOpen(ctx) {
		const root = ctx.containerEl;
		const leaf = ctx.view.containerEl;
		const isPaper = () =>
			SETTINGS.paperThemes.some((t) => leaf.classList.contains(t)) ||
			(SETTINGS.paperInLightMode && document.body.classList.contains("theme-light"));
		users++;

		// re-measure an image whenever its shown size changes (pane resize, grid re-flow)
		const sized = new ResizeObserver((entries) => {
			const paper = isPaper();
			for (const e of entries) if (e.target instanceof HTMLImageElement) paint(e.target, paper);
		});
		const watched = new WeakSet<Element>();
		const scan = (el: ParentNode) => {
			const imgs = el instanceof HTMLImageElement ? [el] : Array.from(el.querySelectorAll?.("img") ?? []);
			for (const img of imgs) {
				if (watched.has(img) || img.closest(SETTINGS.skip)) continue;
				watched.add(img);
				sized.observe(img); // fires once straight away, which paints it
			}
		};
		scan(root);

		const added = new MutationObserver((records) => {
			for (const r of records) {
				if (r.type === "attributes" && r.target instanceof HTMLImageElement) {
					delete r.target.dataset[MARK];
					paint(r.target, isPaper());
				} else r.addedNodes.forEach((n) => n instanceof Element && scan(n));
			}
		});
		added.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });

		return () => {
			added.disconnect();
			sized.disconnect();
			root.querySelectorAll<HTMLElement>("img").forEach(unpaint);
			if (--users <= 0) {
				users = 0;
				dropFilters();
			}
		};
	},
} satisfies JsClass;
