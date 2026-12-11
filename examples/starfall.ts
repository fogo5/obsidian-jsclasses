/*
 * ✦ starfall ✦ — celestial dividers + a meteor-rain header.
 *
 * Use in a note:     jsclasses: starfall
 *
 * • Every `---` divider becomes line art, cycling through six designs
 *   (constellation, shooting-star arrows, crescent moon, ringed planet,
 *   falling star, sun). Dividers span the full text width at a fixed height:
 *   the end pieces and the centre ornament keep their size, only the plain
 *   lines between them stretch.
 * • Meteors fall at the top of the note and burn up before the text.
 *
 * Tweak colours and sizes in SETTINGS below. Everything is drawn here as SVG.
 */
import type { JsClass, JsClassContext } from "jsclasses";

/* ════════════════════════════ settings ════════════════════════════ */

const SETTINGS = `
  --starfall-color: var(--color-purple);
  --starfall-height: 2.4rem;          /* height of a divider (design 2 is 1.5×) */
  --starfall-width: 100%;             /* of the text column */
  --starfall-opacity: 0.85;
  --starfall-rain-height: 22rem;      /* how far the meteors fall before burning up */
  --starfall-rain-opacity: 0.32;
  --starfall-rain-cold: var(--color-purple);
  --starfall-rain-hot: var(--color-orange);
`;

/* ════════════════════════════ numbering ════════════════════════════ */

const DIVIDER = /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/;
const SETEXT_UNDERLINE = /^ {0,3}-+[ \t]*$/;
const FENCE = /^ {0,3}(`{3,}|~{3,})/;
/** Lines after which a `---` can't be a heading underline */
const NOT_PARAGRAPH = /^ {0,3}(#{1,6}(\s|$)|>|[-*+][ \t]|\d+[.)][ \t]|\|)/;

/** 0-based line number → design number (1…n) for every divider in the note. */
function findDividers(lines: string[], designs: number): Map<number, number> {
	const found = new Map<number, number>();
	let i = 0;
	if (lines[0]?.trim() === "---") {
		// skip the properties block
		i = 1;
		while (i < lines.length && !/^(---|\.\.\.)[ \t]*$/.test(lines[i])) i++;
		i++;
	}
	let fence: string | null = null;
	let count = 0;
	for (; i < lines.length; i++) {
		const line = lines[i];
		const f = line.match(FENCE);
		if (fence) {
			if (f && f[1][0] === fence[0] && f[1].length >= fence.length && line.trim() === f[1]) fence = null;
			continue;
		}
		if (f) {
			fence = f[1];
			continue;
		}
		if (!DIVIDER.test(line)) continue;
		// "Some text\n---" is a level-2 heading, not a divider
		const prev = lines[i - 1] ?? "";
		if (SETEXT_UNDERLINE.test(line) && prev.trim() !== "" && !NOT_PARAGRAPH.test(prev) && !DIVIDER.test(prev)) continue;
		found.set(i, (count++ % designs) + 1);
	}
	return found;
}

/* ════════════════════════════ drawing helpers ════════════════════════════ */

const r2 = (v: number) => Math.round(v * 100) / 100;

function svgUrl(viewBox: string, body: string, strokeWidth: number, stretch = false): string {
	const svg =
		`<svg xmlns='http://www.w3.org/2000/svg' viewBox='${viewBox}'${stretch ? " preserveAspectRatio='none'" : ""} ` +
		`fill='none' stroke='black' stroke-width='${strokeWidth}' stroke-linecap='round' stroke-linejoin='round'>${body}</svg>`;
	return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** 4-point sparkle with gently concave sides */
function sparkle(x: number, y: number, s: number, roundness = 0.18) {
	const c = r2(roundness * s);
	return `<path d='M${x},${y - s} Q${x + c},${y - c} ${x + s},${y} Q${x + c},${y + c} ${x},${y + s} Q${x - c},${y + c} ${x - s},${y} Q${x - c},${y - c} ${x},${y - s} Z'/>`;
}
const plus = (x: number, y: number, s = 2.2) => `<path d='M${x - s},${y} H${x + s} M${x},${y - s} V${y + s}'/>`;
const dot = (x: number, y: number, r = 0.9) => `<circle cx='${x}' cy='${y}' r='${r}' fill='black' stroke='none'/>`;
function asterisk(x: number, y: number, s = 3.5) {
	const d = [90, 30, -30]
		.map((a) => {
			const dx = r2(s * Math.cos((a * Math.PI) / 180)), dy = r2(s * Math.sin((a * Math.PI) / 180));
			return `M${r2(x - dx)},${r2(y - dy)} L${r2(x + dx)},${r2(y + dy)}`;
		})
		.join(" ");
	return `<path d='${d}'/>`;
}
const STAR5 = "M0,-6 L1.47,-2.02 L5.71,-1.85 L2.38,0.77 L3.53,4.85 L0,2.5 L-3.53,4.85 L-2.38,0.77 L-5.71,-1.85 L-1.47,-2.02 Z";
const star5 = (x: number, y: number, k = 1) => `<path transform='translate(${x} ${y}) scale(${k})' d='${STAR5}'/>`;

/* ════════════════════════════ divider designs ════════════════════════════
 * Each design is cut into parts, all sharing one vertical viewBox (y0, vbH):
 *   cap    – the left end piece (mirrored for the right end); fixed size
 *   center – the ornament in the middle; fixed size
 *   rail   – lines between cap and center; stretched horizontally to fit
 *   tile   – alternative to rail: a pattern repeated between cap and center
 *   spots  – small fixed-size marks placed at a fraction along the rail
 * Part coordinates are in the design's own units; x0/w give its horizontal span.
 */
interface Part { x0: number; w: number; body: string }
interface Design {
	name: string;
	y0: number;
	vbH: number;
	strokeWidth: number;
	heightScale: number;
	cap: Part;
	center: Part;
	rail?: Part;
	/** anchor "center": tiles start at the ornament's right edge; keep the tile's content clear of
	 *  the points where its left-side copies meet the ornament (tile offsets ≡ centre width). */
	tile?: Part & { anchor?: "cap" | "center" };
	spots?: { at: number; part: Part }[];
}

const DOTS = "stroke-dasharray='0.01 3.4'";

/* 1 — constellation & planet, drawn in the reference image's coordinates (centre at x = 650) */
type Star = [x: number, y: number, size: number, faded?: boolean];
const sharpStar = ([x, y, size, faded]: Star) =>
	faded ? `<g stroke-opacity='0.45'>${sparkle(x, y, size, 0.1)}</g>` : sparkle(x, y, size, 0.1);
/** Constellation lines between stars, stopping short of each star. */
function links(stars: Star[], pairs: [number, number][]) {
	const d = pairs.map(([a, b]) => {
		const [x1, y1, s1] = stars[a], [x2, y2, s2] = stars[b];
		const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
		const g1 = s1 * 0.55 + 6, g2 = s2 * 0.55 + 6;
		return `M${r2(x1 + ux * g1)},${r2(y1 + uy * g1)} L${r2(x2 - ux * g2)},${r2(y2 - uy * g2)}`;
	});
	return `<path d='${d.join(" ")}'/>`;
}
const mirrorStars = (stars: Star[]): Star[] => stars.map(([x, y, s, f]) => [1300 - x, y, s, f]);

// outer group (fixed end piece)
const C1_CAP: Star[] = [[68, 113, 17], [124, 77, 14], [200, 84, 9], [150, 115, 13], [222, 120, 9]];
// middle band, repeated as often as the width allows. Two different 240-wide halves;
// stars stay clear of x = 0, 240 and 480 so the band can end cleanly at any of them.
const C1_BAND: Star[] = [
	[26, 100, 11], [74, 128, 8], [104, 104, 11, true], [150, 126, 10], [184, 92, 8], [214, 124, 9],
	[262, 120, 9], [298, 84, 12], [342, 106, 8], [374, 138, 10], [412, 96, 11, true], [454, 124, 9],
];
const C1_BAND_DUST =
	plus(52, 86, 3.5) + dot(44, 118, 1.8) + plus(124, 146, 3) + dot(128, 86, 1.6) + plus(166, 70, 3) +
	dot(96, 152, 1.4) + dot(10, 132, 1.6) + dot(232, 78, 1.4) + plus(196, 150, 3) + dot(232, 146, 1.6) + dot(82, 70, 1.4) +
	plus(278, 148, 3.5) + dot(320, 140, 1.8) + plus(356, 74, 3) + dot(392, 112, 1.6) + plus(432, 150, 3) +
	dot(250, 80, 1.4) + dot(470, 92, 1.6) + dot(436, 72, 1.4) + plus(318, 66, 3);
// crown around the planet
const C1_CROWN: Star[] = [[548, 103, 12], [582, 70, 14], [582, 145, 11]];

function planet() {
	const halo = [-28, 303]; // dotted halo, leaving a gap where the moon sits
	const p = (deg: number, r: number) => `${r2(650 + r * Math.cos((deg * Math.PI) / 180))},${r2(110 + r * Math.sin((deg * Math.PI) / 180))}`;
	return (
		"<circle cx='650' cy='110' r='37'/>" +
		`<path stroke-dasharray='0.01 7' d='M${p(halo[0], 45)} A45,45 0 1 1 ${p(halo[1], 45)}'/>` +
		"<path d='M630,77 C614,92 642,100 627,112 C613,124 641,131 626,145 M664,90 C651,102 676,110 663,122 C652,132 676,138 671,146'/>" +
		"<circle cx='688' cy='72' r='13'/><path stroke-width='2.6' d='M684,61 q7,4 2,10 q-4,5 4,10'/>"
	);
}

const DESIGNS: Design[] = [
	{
		name: "constellation & planet",
		y0: 50, vbH: 115, strokeWidth: 3.2, heightScale: 1.6,
		cap: {
			x0: 45, w: 205,
			body:
				C1_CAP.map(sharpStar).join("") +
				links(C1_CAP, [[0, 1], [1, 2], [3, 4]]) +
				plus(112, 113, 4) + plus(238, 93, 4) +
				dot(92, 127, 1.8) + dot(178, 103, 1.8) + dot(163, 74, 1.6) + dot(244, 113, 1.6),
		},
		// constellations + star dust, repeated outward from the planet
		tile: {
			x0: 0, w: 480, anchor: "center",
			body:
				C1_BAND.map(sharpStar).join("") +
				links(C1_BAND, [[0, 1], [2, 3], [3, 4], [4, 5], [6, 7], [7, 8], [8, 9], [10, 11]]) +
				C1_BAND_DUST,
		},
		center: {
			x0: 530, w: 240,
			body:
				planet() +
				C1_CROWN.map(sharpStar).join("") + mirrorStars(C1_CROWN).map(sharpStar).join("") +
				links(C1_CROWN, [[0, 1], [0, 2]]) + links(mirrorStars(C1_CROWN), [[0, 1], [0, 2]]) +
				dot(560, 76, 1.6) + dot(612, 66, 1.4) + plus(540, 128, 3.5) + dot(740, 76, 1.6) + plus(760, 128, 3.5) + dot(606, 156, 1.4),
		},
	},
	{
		// drawn in the reference image's own coordinates
		name: "shooting-star arrows",
		y0: 34, vbH: 152, strokeWidth: 3.6, heightScale: 1.5,
		cap: {
			x0: 40, w: 160,
			body:
				"<path d='M58,88 L85,101 L118,75 L92,108 L105,133 L80,119 L48,145 L72,111 Z'/>" +
				"<path d='M118,75 H200 M105,133 H200 M138,95 H200 M110,106 H193 M128,120 H170 M178,120 H187'/>",
		},
		rail: {
			x0: 200, w: 402,
			body:
				"<path d='M200,75 H272 M200,133 H255 M200,95 H318 M350,95 H500 M373,106 H548 M228,113 H303 M325,120 H423'/>" +
				"<path vector-effect='non-scaling-stroke' stroke-width='2' stroke-dasharray='0.01 6' " +
				"d='M280,75 H372 M200,85 H250 M508,95 H534 M556,106 H602 M430,120 H468 M262,133 H345'/>",
		},
		spots: [
			{ at: (333 - 200) / 402, part: { x0: -10, w: 20, body: asterisk(0, 95, 7.5) } },
			{ at: (211 - 200) / 402, part: { x0: -10, w: 20, body: asterisk(0, 113, 7.5) } },
		],
		center: {
			x0: 602, w: 96,
			body:
				"<path d='" +
				[16, 106, 196, 286]
					.map((a) => {
						const p = (deg: number) => `${r2(650 + 37 * Math.cos((deg * Math.PI) / 180))},${r2(110 + 37 * Math.sin((deg * Math.PI) / 180))}`;
						return `M${p(a)} A37,37 0 0 1 ${p(a + 58)}`;
					})
					.join(" ") +
				"'/>" +
				"<path d='M650,52 Q658,102 694,110 Q658,118 650,168 Q642,118 606,110 Q642,102 650,52 Z'/>" +
				"<path d='M650,38 V45 M650,175 V182'/>",
		},
	},
	...(
		[
			["crescent moon", "star", "<path d='M4,10.83 A10,10 0 1 0 4,29.17 A11,11 0 0 1 4,10.83 Z'/>"],
			[
				"ringed planet", "ring",
				"<g transform='rotate(-14 0 20)'><circle cx='0' cy='20' r='9'/>" +
					"<path d='M-17,20 A17,5 0 0 0 17,20 M-17,20 A17,5 0 0 1 -7.83,15.56 M7.83,15.56 A17,5 0 0 1 17,20'/></g>",
			],
			[
				"falling star", "ring",
				star5(-6, 16, 1.45) + "<path d='M-1,20.5 Q6,22 12,27 M-3.5,24.5 Q2,28 6,33 M1.5,17 Q8,17 13,20'/>",
			],
			[
				"sun", "star",
				"<circle cx='0' cy='20' r='5'/><path d='" +
					Array.from({ length: 8 }, (_, i) => {
						const a = (i * Math.PI) / 4, outer = i % 2 ? 10.5 : 12;
						return `M${r2(8 * Math.cos(a))},${r2(20 + 8 * Math.sin(a))} L${r2(outer * Math.cos(a))},${r2(20 + outer * Math.sin(a))}`;
					}).join(" ") +
					"'/>",
			],
		] as [string, "star" | "ring", string][]
	).map(
		([name, end, ornament]): Design => ({
			name,
			y0: 0, vbH: 40, strokeWidth: 1.4, heightScale: 1,
			cap: { x0: 0, w: 24, body: end === "star" ? star5(13, 20, 1.05) : "<circle cx='12' cy='20' r='3'/>" },
			rail: {
				x0: 0, w: 260,
				body:
					"<path d='M0,20 H260'/>" +
					"<path stroke-width='1' d='M30,24.5 L260,21.2'/>" +
					"<path d='M95,13.5 H140 M168,13.5 H232 M128,28.5 H176'/>" +
					`<path vector-effect='non-scaling-stroke' ${DOTS} d='M48,13.5 H84 M186,28.5 H222'/>`,
			},
			center: { x0: -22, w: 44, body: ornament },
		}),
	),
];

/** CSS for one design: a stack of mask layers, each part placed in its own layer. */
function designDeclarations(d: Design): string {
	// lengths in the design's units, scaled by the divider's height
	const u = (units: number) => `var(--sf-h) * ${r2(units / d.vbH)}`;
	const vb = (p: Part) => `${p.x0} ${d.y0} ${p.w} ${d.vbH}`;
	const flip = (p: Part) => `<g transform='matrix(-1 0 0 1 ${2 * p.x0 + p.w} 0)'>${p.body}</g>`;
	const capW = d.cap.w, half = d.center.w / 2;

	type Layer = { image: string; size: string; position: string; repeat: string; composite: string };
	const layers: Layer[] = [];
	const add = (image: string, size: string, position: string, repeat = "no-repeat", composite = "add") =>
		layers.push({ image, size, position, repeat, composite });

	add(svgUrl(vb(d.cap), d.cap.body, d.strokeWidth), "auto 100%", "left 0 top 0");
	add(svgUrl(vb(d.cap), flip(d.cap), d.strokeWidth), "auto 100%", "right 0 top 0");
	add(svgUrl(vb(d.center), d.center.body, d.strokeWidth), "auto 100%", "center top");

	for (const { at, part } of d.spots ?? []) {
		const img = svgUrl(vb(part), part.body, d.strokeWidth);
		const offset = `calc(${r2(at * 50)}% + ${u(capW - part.w / 2 - at * (capW + half))})`;
		add(img, "auto 100%", `left ${offset} top 0`);
		add(img, "auto 100%", `right ${offset} top 0`);
	}

	if (d.rail) {
		const size = `calc(50% - ${u(capW + half)} + 2px) 100%`;
		add(svgUrl(vb(d.rail), d.rail.body, d.strokeWidth, true), size, `left calc(${u(capW)} - 1px) top 0`);
		add(svgUrl(vb(d.rail), flip(d.rail), d.strokeWidth, true), size, `right calc(${u(capW)} - 1px) top 0`);
	}
	if (d.tile) {
		// limit the repeating tile to the stretches between the caps and the centre,
		// fading in softly next to the caps so a cut-off tile never shows a hard edge
		const a = `calc(${u(capW)})`, b = `calc(50% - ${u(half)})`, c = `calc(50% + ${u(half)})`, e = `calc(100% - ${u(capW)})`;
		const fadeIn = `calc(${u(capW + 30)})`, fadeOut = `calc(100% - ${u(capW + 30)})`;
		add(
			`linear-gradient(to right, transparent ${a}, #000 ${fadeIn}, #000 ${b}, transparent ${b}, transparent ${c}, #000 ${c}, #000 ${fadeOut}, transparent ${e})`,
			"100% 100%", "0 0", "no-repeat", "intersect",
		);
		const start = d.tile.anchor === "center" ? c : a;
		add(svgUrl(vb(d.tile), d.tile.body, d.strokeWidth), "auto 100%", `left ${start} top 0`, "repeat-x");
	}

	const list = (k: keyof Layer) => layers.map((l) => l[k]).join(",\n      ");
	return `
  --sf-h: calc(var(--starfall-height) * ${d.heightScale});
  height: var(--sf-h) !important;
  mask-image: ${list("image")};
  mask-size: ${list("size")};
  mask-position: ${list("position")};
  mask-repeat: ${list("repeat")};
  mask-composite: ${list("composite")};`;
}

/* ════════════════════════════ meteor rain ════════════════════════════ */

const TW = 460, TH = 322, ANG = -35; // TH/TW = tan 35°, so the tile lines up with the fall
const CA = Math.cos((ANG * Math.PI) / 180), SA = Math.sin((ANG * Math.PI) / 180);
type Item = [body: string, bbox: [number, number, number, number]];

function meteor(R: number, L: number, style: "big" | "mid" | "slim"): Item {
	const f = (v: number) => r2(v);
	let out =
		`<circle r='${R}'/><circle cx='${f(-R * 0.15)}' cy='${f(R * 0.1)}' r='${f(R * 0.72)}' stroke-width='1'/>` +
		`<path d='M0,${-R} C${f(L * 0.35)},${f(-R * 1.15)} ${f(L * 0.75)},${f(-R * 0.7)} ${L},${f(-R * 0.35)} ` +
		`C${f(L * 0.7)},${f(R * 0.15)} ${f(L * 0.4)},${f(R * 0.95)} 0,${R}'/>`;
	if (style !== "slim") {
		out +=
			`<path stroke-width='1.2' d='M${f(R * 0.6)},${f(-R * 1.3)} Q${f(L * 0.5)},${f(-R * 1.55)} ${f(L * 1.12)},${f(-R * 0.95)} ` +
			`M${f(L * 0.4)},${f(R * 0.8)} Q${f(L * 0.7)},${f(R * 0.35)} ${f(L * 0.95)},${f(-R * 0.05)}'/>` +
			`<circle cx='${f(L * 1.08)}' cy='${f(-R * 0.35)}' r='1.6' stroke-width='1'/>` +
			`<circle cx='${f(L * 1.16)}' cy='${f(-R * 0.75)}' r='1.1' stroke-width='1'/>`;
	}
	if (style === "big") {
		out +=
			`<g stroke-width='1.1'>` +
			`<ellipse cx='${f(L * 0.36)}' cy='${f(-R * 0.4)}' rx='${f(L * 0.1)}' ry='${f(R * 0.16)}'/>` +
			`<ellipse cx='${f(L * 0.58)}' cy='${f(R * 0.02)}' rx='${f(L * 0.09)}' ry='${f(R * 0.13)}'/>` +
			`<ellipse cx='${f(L * 0.3)}' cy='${f(R * 0.42)}' rx='${f(L * 0.07)}' ry='${f(R * 0.12)}'/>` +
			`<path d='M${f(L * 0.72)},${f(-R * 0.55)} L${f(L * 0.85)},${f(-R * 0.45)}'/></g>`;
	}
	if (style === "mid") {
		out +=
			`<path stroke-width='1.1' d='M${f(R * 2)},${f(-R * 0.45)} Q${f(L * 0.45)},${f(-R * 0.75)} ${f(L * 0.72)},${f(-R * 0.5)}'/>` +
			dot(f(R * 1.7), f(R * 0.25), 1.1) + dot(f(R * 2.6), f(-R * 0.05));
	}
	if (style === "slim") {
		out +=
			`<path stroke-width='1.1' d='M${f(R * 1.6)},${f(-R * 0.4)} Q${f(L * 0.45)},${f(-R * 0.7)} ${f(L * 0.75)},${f(-R * 0.5)} ` +
			`M${f(L * 0.5)},${f(R * 0.55)} Q${f(L * 0.75)},${f(R * 0.1)} ${f(L * 1.02)},${f(-R * 0.2)}'/>`;
	}
	return [out, [-R * 1.2, -R * 1.7, L * 1.25, R * 1.2]];
}

function pebble(r: number): Item {
	const f = r2;
	return [
		`<ellipse rx='${f(r * 1.3)}' ry='${r}'/><circle cx='${f(-r * 0.25)}' r='${f(r * 0.6)}' stroke-width='1'/>` +
			`<path stroke-width='1' d='M${f(r * 0.9)},${f(-r * 0.8)} Q${f(r * 1.8)},${f(-r * 0.9)} ${f(r * 2.2)},${f(-r * 0.5)}'/>` +
			`<circle cx='${f(r * 2.2)}' cy='${f(-r * 1.2)}' r='1.4' stroke-width='1'/><circle cx='${f(r * 2.9)}' cy='${f(-r * 0.5)}' r='1'/>` +
			`<circle cx='${f(r * 2.8)}' cy='${f(-r * 1.7)}' r='0.9'/>`,
		[-r * 1.4, -r * 2, r * 3.1, r * 1.1],
	];
}

const drop = (l: number): Item => [`<ellipse rx='${l}' ry='2.3'/>`, [-l - 3, -4, l + 3, 4]];

/** Place an item, adding wrapped copies so the tile repeats seamlessly. */
function place(x: number, y: number, [body, [x0, y0, x1, y1]]: Item): string {
	const corners = [[x0, y0], [x0, y1], [x1, y0], [x1, y1]].map(([px, py]) => [x + px * CA - py * SA, y + px * SA + py * CA]);
	const xs = corners.map((c) => c[0]), ys = corners.map((c) => c[1]);
	let out = "";
	for (const dx of [-TW, 0, TW])
		for (const dy of [-TH, 0, TH]) {
			if (Math.max(...xs) + dx < 0 || Math.min(...xs) + dx > TW || Math.max(...ys) + dy < 0 || Math.min(...ys) + dy > TH) continue;
			out += `<g transform='translate(${r2(x + dx)} ${r2(y + dy)}) rotate(${ANG})'>${body}</g>`;
		}
	return out;
}

function rainTile(): string {
	const items: [number, number, Item][] = [
		[70, 255, meteor(16, 160, "big")], [305, 125, meteor(13, 130, "big")],
		[185, 95, meteor(9, 95, "mid")], [255, 300, meteor(8, 85, "mid")],
		[405, 280, meteor(7, 80, "slim")], [35, 125, meteor(6, 70, "slim")],
		[160, 228, pebble(6)], [440, 150, pebble(5)], [110, 22, pebble(5)], [365, 215, pebble(4.5)],
		...([
			[30, 30, 8], [255, 22, 10], [140, 150, 9], [225, 240, 7], [345, 35, 8], [445, 75, 9],
			[18, 205, 8], [395, 190, 7], [135, 305, 9], [60, 315, 6], [250, 185, 6], [430, 318, 8],
			[85, 70, 6], [330, 230, 6], [200, 160, 5], [440, 230, 6], [90, 185, 5],
		] as const).map(([x, y, l]): [number, number, Item] => [x, y, drop(l)]),
	];
	return svgUrl(`0 0 ${TW} ${TH}`, items.map(([x, y, it]) => place(x, y, it)).join(""), 1.6);
}

/* ════════════════════════════ stylesheet ════════════════════════════ */

function buildCss(): string {
	const hr = (i: number) => `.starfall hr.starfall-hr-${i},\n.starfall .cm-line.starfall-hr-${i} hr`;
	let css = `/* starfall (generated by .obsidian/jsclasses/starfall.ts) */
.starfall {${SETTINGS}}

.starfall hr {
  border: none !important;
  background-color: var(--starfall-color) !important;
  width: var(--starfall-width);
  max-width: 100%;
  margin: 1.4em auto !important;
  opacity: var(--starfall-opacity);
}
`;
	DESIGNS.forEach((d, i) => {
		// design 1 is also the look for untagged rules (callouts, embeds, …)
		const selector = i === 0 ? `.starfall hr,\n${hr(1)}` : hr(i + 1);
		css += `\n/* ${i + 1}. ${d.name} */\n${selector} {${designDeclarations(d)}\n}\n`;
	});

	const scrollers = [".starfall .markdown-preview-view", ".starfall .markdown-source-view .cm-scroller"];
	css += `
/* meteor rain: at the very top of the note, scrolls away with it */
.starfall { --starfall-rain: ${rainTile()}; }
${scrollers.join(",\n")} { position: relative; }
${scrollers.map((s) => s + "::before").join(",\n")} {
  content: "";
  position: absolute;
  top: 0; left: 0; right: 0;
  height: var(--starfall-rain-height);
  z-index: 0;
  pointer-events: none;
  opacity: var(--starfall-rain-opacity);
  background: linear-gradient(to bottom, var(--starfall-rain-cold) 0%, var(--starfall-rain-cold) 25%, var(--starfall-rain-hot) 75%);
  mask:
    linear-gradient(to bottom, #000 0%, #000 30%, transparent 100%) 0 0 / 100% 100% no-repeat,
    var(--starfall-rain) 0 0 / ${TW}px ${TH}px repeat;
  mask-composite: intersect;
}
.starfall .markdown-preview-view > .markdown-preview-sizer,
.starfall .markdown-source-view .cm-scroller > .cm-sizer { position: relative; z-index: 1; }
`;
	return css;
}

/* ════════════════════════════ hooks ════════════════════════════ */

const dividers = (ctx: JsClassContext) => ctx.memo("starfall-dividers", () => findDividers(ctx.lines(), DESIGNS.length));
const classesFor = (design: number) => ["starfall-hr", `starfall-hr-${design}`];

export default {
	css: buildCss,

	lineClass(line, ctx) {
		const design = dividers(ctx).get(line.number);
		return design ? classesFor(design) : null;
	},

	render(el, ctx) {
		if (!ctx.section) return;
		const hr = el.tagName === "HR" ? el : el.querySelector(":scope > hr");
		if (!hr) return;
		const design = dividers(ctx).get(ctx.section.lineStart);
		hr.classList.remove(...Array.from(hr.classList).filter((c) => c.startsWith("starfall-hr")));
		if (design) hr.classList.add(...classesFor(design));
	},
} satisfies JsClass;
