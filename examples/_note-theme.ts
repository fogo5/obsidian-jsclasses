/*
 * Shared helper for the note themes (parchment, grimoire, decree, …).
 * Not a theme itself: the leading underscore marks it as a helper.
 *
 * A theme is its CSS plus whole-note heading numbering. Every level-2 heading
 * gets two classes in Live Preview and reading view:
 *
 *   jsc-h2  jsc-n<number>
 *
 * and `jsc-n<number>` sets two CSS variables the theme can show:
 *
 *   --jsc-num:    "7"
 *   --jsc-roman:  "VII"
 *
 * e.g.  .HyperMD-header-2.jsc-h2::before { content: var(--jsc-roman); }
 *
 * Numbers come from the note's text, not from what's on screen, so they never
 * restart while scrolling (CSS counters only see the rendered part). Level-1
 * headings get no number; each one starts the numbering over at I.
 */
import type { JsClass, JsClassContext } from "jsclasses";

const FENCE = /^ {0,3}(`{3,}|~{3,})/;
const ATX_H1 = /^ {0,3}#(?:[ \t]|$)/;
const ATX_H2 = /^ {0,3}##(?:[ \t]|$)/;
const SETEXT_H2 = /^ {0,3}-+[ \t]*$/;
const SETEXT_H1 = /^ {0,3}=+[ \t]*$/;
/** Lines that can't be the text of a setext heading */
const NOT_PARAGRAPH = /^ {0,3}(#{1,6}(\s|$)|>|[-*+][ \t]|\d+[.)][ \t]|\||([-*_])(?:[ \t]*\3){2,}[ \t]*$)/;

/** 0-based line number → heading number (1, 2, …) for every level-2 heading; restarts after each level-1 heading. */
export function h2Numbers(lines: string[]): Map<number, number> {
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
		if (ATX_H1.test(line)) {
			count = 0; // a new top-level section starts the numbering over
			continue;
		}
		if (ATX_H2.test(line)) {
			found.set(i, ++count);
			continue;
		}
		// "Text\n---" / "Text\n===" — setext headings (level 2 / level 1)
		const next = lines[i + 1];
		if (
			next !== undefined &&
			line.trim() !== "" &&
			!NOT_PARAGRAPH.test(line) &&
			!SETEXT_H1.test(line) &&
			(lines[i - 1] ?? "").trim() === "" // only a one-line paragraph, the common case
		) {
			if (SETEXT_H2.test(next)) {
				found.set(i, ++count);
				i++; // skip the underline
			} else if (SETEXT_H1.test(next)) {
				count = 0;
				i++;
			}
		}
	}
	return found;
}

export function roman(n: number): string {
	const table: [number, string][] = [
		[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
		[50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
	];
	let out = "";
	for (const [v, s] of table) while (n >= v) (out += s), (n -= v);
	return out;
}

const MAX_NUMBERED = 300;
let numberCss: string | undefined;
/** `.jsc-n7 { --jsc-num: "7"; --jsc-roman: "VII"; }` for 1…MAX_NUMBERED */
export function numberVars(): string {
	if (numberCss) return numberCss;
	const rules: string[] = [];
	for (let n = 1; n <= MAX_NUMBERED; n++) rules.push(`.jsc-n${n}{--jsc-num:"${n}";--jsc-roman:"${roman(n)}"}`);
	return (numberCss = `\n/* heading numbers (set by the script) */\n${rules.join("\n")}\n`);
}

export const headingNumbers = (ctx: JsClassContext) => ctx.memo("jsc-h2-numbers", () => h2Numbers(ctx.lines()));

const classesFor = (n: number) => ["jsc-h2", `jsc-n${n}`];

/** A note theme: its CSS, plus whole-note numbering of level-2 headings. */
export function noteTheme(css: string): JsClass {
	return {
		css: () => css + numberVars(),

		lineClass(line, ctx) {
			const n = headingNumbers(ctx).get(line.number);
			return n ? classesFor(n) : null;
		},

		render(el, ctx) {
			if (!ctx.section) return;
			const h2 = el.tagName === "H2" ? el : el.querySelector(":scope > h2");
			if (!h2) return;
			h2.classList.remove(...Array.from(h2.classList).filter((c) => /^jsc-(h2|n\d+)$/.test(c)));
			const n = headingNumbers(ctx).get(ctx.section.lineStart);
			if (n) h2.classList.add(...classesFor(n));
		},
	};
}

export default {} satisfies JsClass;
