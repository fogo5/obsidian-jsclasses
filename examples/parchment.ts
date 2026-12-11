/*
 * ✦ parchment ✦ — Note Parchment Scroll
 *
 *
 * Use in a note:     jsclasses: parchment
 *
 * Ported from the note_parchment.css snippet. Level-2 headings are numbered by the
 * script from the whole note (see _note-theme.ts), so the numerals no longer
 * restart when you scroll. Styles Live Preview and reading view, including
 * notes shown in a canvas or embedded in another note.
 */
import { noteTheme } from "./_note-theme";

export default noteTheme(`
/* see: https://codepen.io/adamstuartclark/pen/xVgMBY */ 

/* Import fonts */
@import url('https://fonts.googleapis.com/css2?family=Pirata+One&family=IM+Fell+English:ital@0;1&display=swap');

/* ── Shared variables ── */
:root {
    /*--parch-base: #fffef0; */
    --parch-base: rgb(255, 231, 207); /* rgb(253, 224, 195) — matches original CodePen */
    --parch-darker: #b8976a;
    --parch-ink:  rgb(89, 64, 38); /*#3b2314; */ 
    --parch-ink-bold: rgb(186, 140, 94);
    --parch-ink-light: #5c3317;
    --parch-roll-height: 40px;
    --tooltip-delay: 0.3s;
    --tooltip-delay-out: 0.1s;
    --tooltip-transition: 0.5s ease;
    --tooltip-transition-out: 0.2s ease;
    --parch-noise: url(data:image/png;base64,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);
    /* SVG wavy-edge filter — only applied to the background shape, never to text */
    --parch-wavy: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cfilter%20id%3D%22w%22%3E%3CfeTurbulence%20baseFrequency%3D%220.02%22%20numOctaves%3D%225%22%20seed%3D%221%22%2F%3E%3CfeDisplacementMap%20in%3D%22SourceGraphic%22%20scale%3D%2215%22%2F%3E%3C%2Ffilter%3E%3C%2Fsvg%3E#w");
}

/* ══════════════════════════════════════════
   PANE BACKGROUND — dark surface behind the parchment
   ══════════════════════════════════════════ */

.workspace-leaf-content.parchment {
    background: radial-gradient(ellipse at center, #3a2a1a 0%, #1e1410 100%) !important;
}

/* ══════════════════════════════════════════
   READING MODE
   ══════════════════════════════════════════ */

/* NOT IMPLEMENTED YET */

/* ══════════════════════════════════════════
   SOURCE / LIVE-PREVIEW MODE
   ══════════════════════════════════════════ */

/* Cursor color */

/* Parchment-colored caret */
:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .cm-content,
:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .cm-scroller,
:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .cm-editor,
:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) {
    caret-color: var(--parch-ink) !important;
}

/* Quill nib cursor */
:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .cm-cursor {
    border-left: none !important;
    width: 8px;
    margin-left: -3px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='24' viewBox='0 0 8 24'%3E%3Cpath d='M1 0 C0.5 8 2 16 4 24 C6 16 7.5 8 7 0Z' fill='%233b2314'/%3E%3Cpath d='M4 4 L4 21' stroke='%235c3317' stroke-width='0.5' opacity='0.3'/%3E%3C/svg%3E");
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center bottom;
}

/* Transparent editor background so the parchment shape shows through */
:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .cm-editor {
    background: transparent !important;
    position: relative;
    z-index: 1;
    timeline-scope: --parch-scroll;
}

/* Font and text color for source view */
:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .cm-scroller {
    font: normal normal normal 100%/1.75 'IM Fell English', Helvetica, Arial, sans-serif;
    color: var(--parch-ink) !important;
    padding: 2em, 4em !important;
    scroll-timeline-name: --parch-scroll;
}

/* Wavy parchment shape — on cm-sizer so it scrolls - We attach ::before and ::after to give it the parchment look */
:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .cm-sizer {
    position: relative;
    max-width: min(var(--file-line-width), calc(100% - 4em));
    margin-top: 3em;
}

/* The main parchment shape, with noise and wavy filter, attached to the cm-sizer so it scrolls with the content. We use ::before so that it appears behind the text. We extend it beyond the viewport on all sides to create the illusion of an infinite scroll of parchment. */
:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .cm-sizer::before {
    content: "";
    position: absolute;
    top: calc(-1 * (var(--parch-roll-height) + 5.6em)); /* need +5 to account for pretty properties banner*/
    bottom: calc(-1 * (var(--parch-roll-height) + 1em));
    left: -2.7em; /* extend to sides of area */
    right: -3em; /* extend to sides of area */
    z-index: -1;
    background-color: var(--parch-base);
    background-image:
        linear-gradient(to right, rgba(101, 67, 33, 0.3), transparent 50px),
        linear-gradient(to left,  rgba(101, 67, 33, 0.3), transparent 50px),
        var(--parch-noise);
    background-blend-mode: normal, normal, multiply;
    box-shadow: 2px 3px 20px black, 0 0 125px #8f5922 inset;
    filter: var(--parch-wavy);    
}

/* Rolls for source view */

@keyframes roll-spin {
    from { background-position-y: 0, 0; }
    to { background-position-y: 0, 280px; }
}

/* Top scroll roll */
:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .cm-editor::before {
    content: "";
    position: sticky;
    top: 0;
    width: min(calc(var(--file-line-width) + 8em), calc(100% - 0em));
    margin-left: auto;
    margin-right: auto;
    display: block;
    height: var(--parch-roll-height);
    margin-top: calc(-1 * (var(--parch-roll-height) + 1em));
    z-index: 20;
    border-radius: 0 0 4px 4px;
    background:
        linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0)), var(--parch-noise),
        repeating-linear-gradient(to bottom,
            #8a6a48 0%, #a08060 10%, var(--parch-darker) 20%,
            #e8d5b0 35%, #f2e6cc 50%, #e8d5b0 65%,
            var(--parch-darker) 80%, #a08060 90%, #8a6a48 100%);
    background-blend-mode: soft-light, normal;
    background-size: auto, 100% 80px;
    animation: roll-spin linear;
    animation-timeline: --parch-scroll;
    box-shadow:
        0 4px 12px rgba(0,0,0,0.35), 0 2px 4px rgba(0,0,0,0.2),
        inset 0 2px 3px rgba(255,255,255,0.25), inset 0 -1px 2px rgba(0,0,0,0.15);
}

/* Bottom scroll roll */
:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .cm-editor::after {
    content: "";
    position: sticky;
    bottom: 0;
    width: min(calc(var(--file-line-width) + 8em), calc(100% - 0em));
    margin-left: auto;
    margin-right: auto;
    display: block;
    height: var(--parch-roll-height);
    margin-bottom: calc(-1 * (var(--parch-roll-height) + 1em));
    z-index: 20;
    border-radius: 4px 4px 0 0;
    background:
        linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0)), var(--parch-noise),
        repeating-linear-gradient(to bottom,
            #8a6a48 0%, #a08060 10%, var(--parch-darker) 20%,
            #e8d5b0 35%, #f2e6cc 50%, #e8d5b0 65%,
            var(--parch-darker) 80%, #a08060 90%, #8a6a48 100%);
    background-size: auto, 100% 80px;
    animation: roll-spin linear;
    animation-timeline: --parch-scroll;
    box-shadow:
        0 -4px 12px rgba(0,0,0,0.35), 0 -2px 4px rgba(0,0,0,0.2),
        inset 0 -2px 3px rgba(255,255,255,0.25), inset 0 1px 2px rgba(0,0,0,0.15);
}

/* Fix for banner image */

:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .banner-image:not(:empty) {
    z-index: 10;
    max-width: min(var(--file-line-width), calc(100% - 5em));
    margin: 25px auto;
    left: 0;
    right: 0;
    top: 22px;
    max-height: 500px;
    mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
    -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);

    
}

.parchment .cm-scroller:has(.banner-image:not(:empty)) > .cm-sizer,
:is(.parchment .markdown-source-view, .markdown-source-view.parchment):has(.banner-image:not(:empty)) > .markdown-preview-sizer {
  --pp-banner-top-spacing: calc(var(--banner-height) + var(--banner-margin));
  margin-top: calc(var(--pp-banner-top-spacing) + 20px);
}

:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .metadata-side-image:not(:empty) {
    margin: 10px;
    z-index: 10;
    width: calc(100% - 5em);
    left: auto;
    right: auto;
    top: 22px;
    max-height: 500px;
}

/* ══════════════════════════════════════════
 FRONTMATTER PROPERTIES
   ══════════════════════════════════════════ */

:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .metadata-properties {
    font-family: 'IM Fell English', serif;
    color: var(--parch-ink);
}

:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .metadata-properties-heading, 
:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .metadata-properties-title {
    font-family: 'Pirata One', sans-serif;
    color: var(--parch-darker);
}

:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .metadata-property-key .metadata-property-key-input {
    color: var(--parch-ink-light);
    font-style: italic;
}

:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .metadata-property-value .metadata-input-text,
:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .metadata-property-value input,
:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .metadata-property-value select,
:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .metadata-property-value textarea {
    color: var(--parch-ink);
}

:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .metadata-property-value .metadata-input-text::placeholder,
:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .metadata-property-value input::placeholder {
    color: var(--parch-darker);
    opacity: 0.5;
}

:is(.parchment .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.parchment) .metadata-add-button {
    color: var(--parch-darker);
    opacity: 0.6;
}

/* ══════════════════════════════════════════
   TYPOGRAPHY (both modes)
   ══════════════════════════════════════════ */

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) h1,
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) h2,
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) h3,
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) h1,
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) h2,
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) h3 {
    font-family: 'Pirata One', sans-serif;
    color: DimGray;
    text-align: center;
    margin: 0.5em 0;
    position: relative;
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) h1,
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) h1 { font-size: 2em; }

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) h2,
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) h2 { font-size: 1.7em; }

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) h3,
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) h3 { font-size: 1.4em; }

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) p,
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) p {
    font-size: 1.2em;
    line-height: 1.6;
    text-align: justify;
    margin-bottom: 1em;
}

/* ── Links & emphasis ── */
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) a,
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .cm-hmd-internal-link {
    color: var(--parch-ink-light);
    text-decoration-color: rgba(127, 51, 0, 0.4);
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) strong,
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) b,
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .cm-strong {
    color: var(--parch-ink-bold);
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) em,
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) em {
    color: #6b3a1f;
}

/* ── Abbreviation tooltips ── */
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) abbr[data-tip] {
    text-decoration: none;
    border-bottom: none;
    position: static;
    cursor: help;
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) abbr[data-tip]::after {
    content: "?";
    font-family: 'IM Fell English', serif;
    font-size: 0.5em;
    display: inline-block;
    width: 1.4em;
    height: 1.4em;
    line-height: 1.4em;
    text-align: center;
    border-radius: 100%;
    border: 2px solid var(--parch-ink-bold);
    color: var(--parch-ink-bold);
    opacity: 0.1;
    margin-left: 0.5em;
    vertical-align: middle;
    transition: opacity var(--tooltip-transition-out);
    transition-delay: var(--tooltip-delay-out);
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) abbr[data-tip]:hover::after {
    opacity: 0.8;
    transition: opacity var(--tooltip-transition);
    transition-delay: var(--tooltip-delay);
}

/* Custom styled tooltip for abbr */
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) abbr[data-tip]::before {
    content: attr(data-tip);
    position: absolute;
    left: 0;
    width: max-content;
    max-width: 100%;
    top: calc(100% + 0.2em);
    font: normal normal normal 100%/1.75 'IM Fell English', Helvetica, Arial, sans-serif;    font-size: 0.55em;
    color: var(--parch-ink);
    background: var(--parch-base);
    border: 1px solid var(--parch-darker);
    border-radius: 4px;
    padding: 0.4em 0.8em;
    white-space: normal;
    text-align: left;
    box-shadow: 2px 3px 8px rgba(0, 0, 0, 0.25);
    opacity: 0;
    pointer-events: none;
    transition: opacity var(--tooltip-transition-out);
    transition-delay: var(--tooltip-delay-out);
    z-index: 10;
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) abbr[data-tip]:hover::before {
    opacity: 1;
    transition: opacity var(--tooltip-transition);
    transition-delay: var(--tooltip-delay);
}

/* ── Watercolor-edge images ── */

/* Ink-frame filter pipeline (like the original codepen's ink-photo-frame.png
   but generated dynamically via SVG). Each image gets unique edges because
   feTurbulence pattern depends on element position/size in the page.

   Pipeline:
   1. feMorphology erode  — shrinks alpha 20px inward from all edges
   2. feGaussianBlur      — softens the eroded edge into a gentle gradient
   3. feTurbulence        — generates organic noise (unique per element position)
   4. feDisplacementMap   — warps the soft edge with noise → watercolor bleed
   5. feComposite "in"    — clips original image through the organic mask

   Center of image stays perfectly sharp; only edges get the treatment.
   The parchment background + noise texture shows through the transparent edges. */



/* ── Horizontal rules as aged dividers ── */
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) hr {
    border: none;
    border-top: 2px solid rgba(127, 51, 0, 0.25);
    margin: 1.5em 3em;
}



/* ── Dataview tables ── */

/* Remove dark border from embedded blocks (dataview, dataviewjs, etc.) */
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .cm-embed-block {
    border: none !important;
    outline: none !important;
    box-shadow: none !important;
    background: transparent !important;
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .cm-embed-block:hover {
    border: none !important;
    outline: none !important;
    box-shadow: none !important;
    background: transparent !important;
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .block-language-dataview,
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .block-language-dataviewjs {
    font-family: 'IM Fell English', serif;
    color: var(--parch-ink);
    border: none !important;
    outline: none !important;
    box-shadow: none !important;
    background: transparent !important;
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .dataview.table-view-table {
    border-collapse: collapse;
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .dataview.table-view-table thead th {
    font-family: 'IM Fell English', serif;
    font-style: italic;
    color: var(--parch-darker);
    border-bottom: 1px solid rgba(184, 151, 106, 0.4);
    background: transparent;
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .dataview.table-view-table tbody tr {
    border-bottom: 1px solid rgba(184, 151, 106, 0.3);
    background: transparent;
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .dataview.table-view-table tbody tr:hover {
    background: rgba(184, 151, 106, 0.1);
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .dataview.table-view-table td,
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .dataview.table-view-table th {
    background: transparent;
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .dataview.table-view-table a {
    color: var(--parch-ink-light);
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .dataview .small-text {
    color: var(--parch-darker);
    opacity: 0.6;
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .dataview-error-box {
    border: none;
    background: transparent;
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .dataview-error-message {
    font-family: 'IM Fell English', serif;
    font-style: italic;
    color: var(--parch-darker);
    opacity: 0.6;
}


/* ── Decorative Roman numeral numerals on h2 headings ── */
:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .HyperMD-header-2.cm-line {
    position: relative;
}

:is(.parchment .markdown-source-view, .markdown-source-view.parchment) .HyperMD-header-2.cm-line.jsc-h2::before {
    content: var(--jsc-roman);
    position: absolute;
    left: 0px;
    top: 57%;
    transform: translateY(-50%);
    z-index: -1;
    font-family: 'Pirata One', serif;
    font-size: 4rem;
    line-height: 1;
    color: rgba(59, 35, 20, 0.12);
    pointer-events: none;
}

/* ══════════════════════════════════════════
   READING VIEW — also canvas nodes, embeds and hover previews
   The same scroll as Live Preview: rolled ends that stay at the top and
   bottom, and a wavy, noisy sheet of parchment behind the text.
   ══════════════════════════════════════════ */

:is(.parchment .markdown-preview-view, .markdown-preview-view.parchment) {
    display: flex;
    flex-direction: column;
    font: normal normal normal 100%/1.75 'IM Fell English', Helvetica, Arial, sans-serif;
    color: var(--parch-ink);
    background: transparent;
    scroll-timeline-name: --parch-read;
}

/* the sheet: the sizer fills the view, so short notes still get a full page */
:is(.parchment .markdown-preview-view, .markdown-preview-view.parchment) > .markdown-preview-sizer {
    position: relative;
    z-index: 0;
    flex: 1 0 auto;
    width: 100%;
    max-width: min(var(--file-line-width), calc(100% - 2em));
    margin: calc(-1 * var(--parch-roll-height) / 2) auto 0 !important;
    padding: calc(var(--parch-roll-height) + 1em) 2.5em calc(var(--parch-roll-height) + 1em) !important;
    min-height: 0 !important;
}

:is(.parchment .markdown-preview-view, .markdown-preview-view.parchment) > .markdown-preview-sizer::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background-color: var(--parch-base);
    background-image:
        linear-gradient(to right, rgba(101, 67, 33, 0.3), transparent 50px),
        linear-gradient(to left,  rgba(101, 67, 33, 0.3), transparent 50px),
        var(--parch-noise);
    background-blend-mode: normal, normal, multiply;
    box-shadow: 2px 3px 20px black, 0 0 125px #8f5922 inset;
    filter: var(--parch-wavy);
}

/* the rolls */
:is(.parchment .markdown-preview-view, .markdown-preview-view.parchment)::before,
:is(.parchment .markdown-preview-view, .markdown-preview-view.parchment)::after {
    content: "";
    position: sticky;
    z-index: 20;
    flex: none;
    display: block;
    width: min(calc(var(--file-line-width) + 6em), 100%);
    height: var(--parch-roll-height);
    margin: 0 auto;
    background:
        linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0)), var(--parch-noise),
        repeating-linear-gradient(to bottom,
            #8a6a48 0%, #a08060 10%, var(--parch-darker) 20%,
            #e8d5b0 35%, #f2e6cc 50%, #e8d5b0 65%,
            var(--parch-darker) 80%, #a08060 90%, #8a6a48 100%);
    background-blend-mode: soft-light, normal;
    background-size: auto, 100% 80px;
    animation: roll-spin linear;
    animation-timeline: --parch-read;
}

:is(.parchment .markdown-preview-view, .markdown-preview-view.parchment)::before {
    top: 0;
    order: -1;
    border-radius: 0 0 4px 4px;
    box-shadow:
        0 4px 12px rgba(0,0,0,0.35), 0 2px 4px rgba(0,0,0,0.2),
        inset 0 2px 3px rgba(255,255,255,0.25), inset 0 -1px 2px rgba(0,0,0,0.15);
}

:is(.parchment .markdown-preview-view, .markdown-preview-view.parchment)::after {
    bottom: 0;
    order: 99;
    margin-top: calc(-1 * var(--parch-roll-height) / 2);
    border-radius: 4px 4px 0 0;
    box-shadow:
        0 -4px 12px rgba(0,0,0,0.35), 0 -2px 4px rgba(0,0,0,0.2),
        inset 0 -2px 3px rgba(255,255,255,0.25), inset 0 1px 2px rgba(0,0,0,0.15);
}

/* typography */
:is(.parchment .markdown-preview-view, .markdown-preview-view.parchment) :is(h1, h2, h3) {
    font-family: 'Pirata One', sans-serif;
    color: DimGray;
    margin: 0.5em 0;
    position: relative;
}
:is(.parchment .markdown-preview-view, .markdown-preview-view.parchment) h1 { font-size: 2em; }
:is(.parchment .markdown-preview-view, .markdown-preview-view.parchment) h2 { font-size: 1.7em; }
:is(.parchment .markdown-preview-view, .markdown-preview-view.parchment) h3 { font-size: 1.4em; }
:is(.parchment .markdown-preview-view, .markdown-preview-view.parchment) p {
    font-size: 1.2em;
    line-height: 1.6;
    text-align: justify;
}
:is(.parchment .markdown-preview-view, .markdown-preview-view.parchment) a {
    color: var(--parch-ink-light);
    text-decoration-color: rgba(127, 51, 0, 0.4);
}
:is(.parchment .markdown-preview-view, .markdown-preview-view.parchment) :is(strong, b) { color: var(--parch-ink-bold); }
:is(.parchment .markdown-preview-view, .markdown-preview-view.parchment) em { color: #6b3a1f; }
:is(.parchment .markdown-preview-view, .markdown-preview-view.parchment) hr {
    border: none;
    border-top: 2px solid rgba(127, 51, 0, 0.25);
    margin: 1.5em 3em;
}
:is(.parchment .markdown-preview-view, .markdown-preview-view.parchment) h2.jsc-h2::before {
    content: var(--jsc-roman);
    position: absolute;
    left: 0;
    top: 57%;
    transform: translateY(-50%);
    z-index: -1;
    font-family: 'Pirata One', serif;
    font-size: 4rem;
    line-height: 1;
    color: rgba(59, 35, 20, 0.12);
    pointer-events: none;
}

/* ── Canvas: the scroll is the node ──
   A canvas node showing a parchment note drops its own frame and background
   (including the older canvas_note_parchment snippet's folded paper), so
   only the scroll shows. */
.canvas-node:has(:is(.markdown-preview-view, .markdown-source-view).parchment) .canvas-node-container {
    background: none !important;
    border: none !important;
    box-shadow: none !important;
}
.canvas-node:has(:is(.markdown-preview-view, .markdown-source-view).parchment) .canvas-node-content {
    background: none !important;
    box-shadow: none !important;
}
.canvas-node:has(:is(.markdown-preview-view, .markdown-source-view).parchment) .canvas-node-content::before,
.canvas-node:has(:is(.markdown-preview-view, .markdown-source-view).parchment) .canvas-node-content::after {
    display: none !important;
}

/* ── Canvas nodes: the scroll, the same whether reading or editing ──
   Full-size rolls across the whole node, a sheet a little narrower than the
   rolls with ragged sides, no scrollbar and no line numbers, so nothing
   moves when you click in. Reading view has to beat Obsidian's embed layout
   (padding, and 16px spacers in ::before/::after); editing runs in an
   iframe whose body is .canvas-node-iframe-body. */
:is(.canvas-node, .canvas-node-iframe-body) {
    --parch-cv-roll: var(--parch-roll-height);   /* roll thickness */
    --parch-cv-inset: 1.2em;                     /* roll end to sheet edge */
    --parch-cv-pad: 2em;                         /* sheet edge to text */
}

/* reading */
.canvas-node .markdown-preview-view.parchment {
    padding: 0 !important;
    scrollbar-width: none;
    font-size: var(--font-text-size) !important;   /* the editor's size, not the canvas embed's */
    line-height: 1.75 !important;
}
.canvas-node .markdown-preview-view.parchment::before,
.canvas-node .markdown-preview-view.parchment::after {
    width: 100% !important;
    height: var(--parch-cv-roll) !important;
    min-height: var(--parch-cv-roll) !important;
    max-height: var(--parch-cv-roll) !important;
    flex: none !important;
}
.canvas-node .markdown-preview-view.parchment > .markdown-preview-sizer {
    flex: 1 0 auto !important;   /* grow with the text (Obsidian's canvas CSS sets a 0 basis) */
    max-width: calc(100% - 2 * var(--parch-cv-inset)) !important;
    margin: calc(-1 * var(--parch-cv-roll) / 2) auto 0 !important;
    padding: calc(var(--parch-cv-roll) / 2 + 1em) var(--parch-cv-pad) !important;
}
.canvas-node .markdown-preview-view.parchment p {
    font-size: inherit !important;
    line-height: inherit !important;
    margin-block: 0 1.75em !important;  /* one blank line, as in the editor */
}

/* editing */
.canvas-node-iframe-body .markdown-source-view.mod-cm6.parchment .cm-editor::before,
.canvas-node-iframe-body .markdown-source-view.mod-cm6.parchment .cm-editor::after {
    position: absolute;
    left: 0;
    width: 100%;
    height: var(--parch-cv-roll);
    margin: 0;
}
.canvas-node-iframe-body .markdown-source-view.mod-cm6.parchment .cm-editor::before { top: 0; bottom: auto; }
.canvas-node-iframe-body .markdown-source-view.mod-cm6.parchment .cm-editor::after { top: auto; bottom: 0; }
.canvas-node-iframe-body .markdown-source-view.mod-cm6.parchment .cm-scroller {
    padding: 0 !important;
    scrollbar-width: none;
    font-size: var(--font-text-size);
    line-height: 1.75;
}
.canvas-node-iframe-body .markdown-source-view.mod-cm6.parchment .cm-scroller::before,
.canvas-node-iframe-body .markdown-source-view.mod-cm6.parchment .cm-scroller::after,
.canvas-node-iframe-body .markdown-source-view.mod-cm6.parchment .cm-gutters {
    display: none !important;
}
.canvas-node-iframe-body .markdown-source-view.mod-cm6.parchment .cm-sizer {
    flex: 1 0 auto !important;   /* grow with the text (Obsidian's canvas CSS sets a 0 basis) */
    box-sizing: border-box;
    width: calc(100% - 2 * var(--parch-cv-inset)) !important;
    max-width: none !important;
    min-height: calc(100% - var(--parch-cv-roll) / 2) !important;
    margin: calc(var(--parch-cv-roll) / 2) auto 0 !important;
    /* bottom: as much room after the last line as reading view's paragraph gap gives */
    padding: calc(var(--parch-cv-roll) / 2 + 1em) var(--parch-cv-pad) calc(var(--parch-cv-roll) / 2 + 2.75em) !important;
}
.canvas-node-iframe-body .markdown-source-view.mod-cm6.parchment .cm-sizer::before {
    inset: 0;
}
`);
