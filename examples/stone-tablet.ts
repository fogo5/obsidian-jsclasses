/*
 * ✦ stone-tablet ✦ — Ruined Stone Tablet
 * Ancient carved stone inscription with chiseled text and cracked edges
 *
 * Use in a note:     jsclasses: stone-tablet
 *
 * Ported from the note_stone_tablet.css snippet. Level-2 headings are numbered by the
 * script from the whole note (see _note-theme.ts), so the numerals no longer
 * restart when you scroll. Styles Live Preview; reading view is unstyled,
 * as before.
 */
import { noteTheme } from "./_note-theme";

export default noteTheme(`
/* Ancient carved stone inscription with chiseled text and cracked edges */

@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Cormorant:ital,wght@0,400;0,600;1,400&display=swap');

/* ── Shared variables ── */
:root {
    --stone-surface: #7a7a78;
    --stone-dark: #4a4a48;
    --stone-light: #a0a09a;
    --stone-chisel: #d0d0c8;
    --stone-chisel-bold: #e0e0d8;
    --stone-shadow: #2a2a28;
    --stone-moss: rgba(80, 110, 60, 0.25);
    --stone-crack: rgba(30, 30, 28, 0.6);
    --stone-noise: url(data:image/png;base64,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);
    /* Crack pattern SVG */
    --stone-crack-pattern: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='600' viewBox='0 0 400 600' opacity='0.15'%3E%3Cpath d='M50,0 L55,80 L40,120 L60,180 L45,250 L70,300' fill='none' stroke='%232a2a28' stroke-width='1.5'/%3E%3Cpath d='M55,80 L90,100 L110,95' fill='none' stroke='%232a2a28' stroke-width='0.8'/%3E%3Cpath d='M350,100 L340,200 L355,280 L330,350 L345,450' fill='none' stroke='%232a2a28' stroke-width='1'/%3E%3Cpath d='M340,200 L310,220 L300,215' fill='none' stroke='%232a2a28' stroke-width='0.6'/%3E%3Cpath d='M200,400 L180,450 L195,520 L175,600' fill='none' stroke='%232a2a28' stroke-width='1.2'/%3E%3C/svg%3E");
}

/* ══════════════════════════════════════════
   PANE BACKGROUND — dark cave / earth
   ══════════════════════════════════════════ */

.workspace-leaf-content.stone-tablet {
    background: radial-gradient(ellipse at center, #2a2a28 0%, #0e0e0d 100%) !important;
}

/* ══════════════════════════════════════════
   SOURCE / LIVE-PREVIEW MODE
   ══════════════════════════════════════════ */

/* Stone-colored caret */
:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .cm-content,
:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .cm-scroller,
:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .cm-editor,
:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) {
    caret-color: var(--stone-chisel) !important;
}

/* Chisel-point cursor */
:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .cm-cursor {
    border-left: none !important;
    width: 6px;
    margin-left: -2px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='6' height='24' viewBox='0 0 6 24'%3E%3Cpolygon points='0,0 6,0 3,24' fill='%23a0a09a'/%3E%3Cline x1='3' y1='2' x2='3' y2='20' stroke='%23d0d0c8' stroke-width='0.5' opacity='0.4'/%3E%3C/svg%3E");
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center bottom;
}

/* Transparent editor background */
:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .cm-editor {
    background: transparent !important;
    position: relative;
    z-index: 1;
}

/* Font and text color — chiseled inscription feel */
:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .cm-scroller {
    font: normal normal normal 100%/1.8 'Cormorant', 'Palatino Linotype', serif;
    color: var(--stone-chisel) !important;
    padding: 2em 4em !important;
    /* Chiseled text shadow for all text */
    text-shadow:
        1px 1px 0 var(--stone-shadow),
        -0.5px -0.5px 0 rgba(200, 200, 195, 0.15);
}

/* Main stone tablet shape */
:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .cm-sizer {
    position: relative;
    max-width: min(var(--file-line-width), calc(100% - 4em));
}

:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .cm-sizer::before {
    content: "";
    position: absolute;
    top: -6em;
    bottom: -2em;
    left: -2.7em;
    right: -3em;
    z-index: -1;
    background-color: var(--stone-surface);
    background-image:
        /* Crack pattern */
        var(--stone-crack-pattern),
        /* Moss in corners */
        radial-gradient(ellipse at 0% 0%, var(--stone-moss), transparent 120px),
        radial-gradient(ellipse at 100% 100%, var(--stone-moss), transparent 150px),
        /* Weathering gradient */
        linear-gradient(to bottom, rgba(0,0,0,0.1), transparent 100px),
        linear-gradient(to top, rgba(0,0,0,0.15), transparent 80px),
        /* Stone grain */
        var(--stone-noise);
    background-blend-mode: normal, normal, normal, normal, normal, overlay;
    box-shadow:
        3px 4px 20px rgba(0, 0, 0, 0.8),
        0 0 50px rgba(0, 0, 0, 0.4) inset,
        inset 2px 2px 4px rgba(160, 160, 154, 0.15),
        inset -2px -2px 4px rgba(0, 0, 0, 0.3);
    /* Rough chipped edges */
    border-radius: 3px 5px 4px 6px;
}

/* Eroded/chipped edge detail */
:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .cm-sizer::after {
    content: "";
    position: absolute;
    top: -5.5em;
    bottom: -1.5em;
    left: -2.3em;
    right: -2.6em;
    z-index: -2;
    background: rgba(42, 42, 40, 0.4);
    border-radius: 6px 3px 5px 4px;
    filter: blur(2px);
}

/* ══════════════════════════════════════════
   FRONTMATTER PROPERTIES
   ══════════════════════════════════════════ */

:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .metadata-properties {
    font-family: 'Cormorant', serif;
    color: var(--stone-chisel);
    text-shadow: 1px 1px 0 var(--stone-shadow);
}

:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .metadata-properties-heading,
:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .metadata-properties-title {
    font-family: 'Cinzel', serif;
    color: var(--stone-light);
    letter-spacing: 0.1em;
    text-transform: uppercase;
}

:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .metadata-property-key .metadata-property-key-input {
    color: var(--stone-light);
    font-style: normal;
    letter-spacing: 0.05em;
}

:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .metadata-property-value .metadata-input-text,
:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .metadata-property-value input,
:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .metadata-property-value select,
:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .metadata-property-value textarea {
    color: var(--stone-chisel);
}

:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .metadata-add-button {
    color: var(--stone-light);
    opacity: 0.4;
}

/* ══════════════════════════════════════════
   TYPOGRAPHY
   ══════════════════════════════════════════ */

:is(.stone-tablet .markdown-source-view, .markdown-source-view.stone-tablet) h1,
:is(.stone-tablet .markdown-source-view, .markdown-source-view.stone-tablet) h2,
:is(.stone-tablet .markdown-source-view, .markdown-source-view.stone-tablet) h3 {
    font-family: 'Cinzel', serif;
    font-weight: 700;
    color: var(--stone-chisel-bold);
    text-align: center;
    margin: 0.6em 0;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    text-shadow:
        2px 2px 0 var(--stone-shadow),
        -1px -1px 0 rgba(200, 200, 195, 0.1);
}

:is(.stone-tablet .markdown-source-view, .markdown-source-view.stone-tablet) h1 { font-size: 1.8em; }
:is(.stone-tablet .markdown-source-view, .markdown-source-view.stone-tablet) h2 { font-size: 1.5em; letter-spacing: 0.12em; }
:is(.stone-tablet .markdown-source-view, .markdown-source-view.stone-tablet) h3 { font-size: 1.2em; letter-spacing: 0.1em; }

:is(.stone-tablet .markdown-source-view, .markdown-source-view.stone-tablet) p {
    font-size: 1.1em;
    line-height: 1.8;
    text-align: justify;
    margin-bottom: 1em;
}

/* ── Links (subtle lighter stone) ── */
:is(.stone-tablet .markdown-source-view, .markdown-source-view.stone-tablet) a,
:is(.stone-tablet .markdown-source-view, .markdown-source-view.stone-tablet) .cm-hmd-internal-link {
    color: var(--stone-light);
    text-decoration: none;
    border-bottom: 1px solid rgba(160, 160, 154, 0.3);
}

:is(.stone-tablet .markdown-source-view, .markdown-source-view.stone-tablet) strong,
:is(.stone-tablet .markdown-source-view, .markdown-source-view.stone-tablet) .cm-strong {
    color: var(--stone-chisel-bold);
    text-shadow:
        2px 2px 0 var(--stone-shadow),
        -1px -1px 0 rgba(200, 200, 195, 0.12);
}

:is(.stone-tablet .markdown-source-view, .markdown-source-view.stone-tablet) em,
:is(.stone-tablet .markdown-source-view, .markdown-source-view.stone-tablet) .cm-em {
    color: var(--stone-light);
    font-style: italic;
}

/* ── Horizontal rules as carved groove ── */
:is(.stone-tablet .markdown-source-view, .markdown-source-view.stone-tablet) hr {
    border: none;
    height: 4px;
    background: linear-gradient(
        to bottom,
        var(--stone-shadow) 0%,
        rgba(160, 160, 154, 0.3) 50%,
        var(--stone-shadow) 100%
    );
    margin: 1.5em 2em;
    border-radius: 2px;
    box-shadow:
        inset 0 1px 1px rgba(200, 200, 195, 0.1),
        0 1px 2px rgba(0, 0, 0, 0.3);
}

/* ── Carved numeral numerals on h2 ── */
:is(.stone-tablet .markdown-source-view, .markdown-source-view.stone-tablet) .HyperMD-header-2.cm-line {
    position: relative;
}

:is(.stone-tablet .markdown-source-view, .markdown-source-view.stone-tablet) .HyperMD-header-2.cm-line.jsc-h2::before {
    content: var(--jsc-roman);
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    z-index: -1;
    font-family: 'Cinzel', serif;
    font-size: 4rem;
    font-weight: 700;
    line-height: 1;
    letter-spacing: 0.1em;
    color: rgba(160, 160, 154, 0.08);
    text-shadow: 2px 2px 0 rgba(0, 0, 0, 0.2);
    pointer-events: none;
}

/* ── Banner image fix ── */
:is(.stone-tablet .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.stone-tablet) .banner-image:not(:empty) {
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
`);
