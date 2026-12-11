/*
 * ✦ cartographer ✦ — Cartographer's Desk
 * Aged map paper on a wooden desk with grid lines and compass-rose motifs
 *
 * Use in a note:     jsclasses: cartographer
 *
 * Ported from the note_cartographer.css snippet. Level-2 headings are numbered by the
 * script from the whole note (see _note-theme.ts), so the numerals no longer
 * restart when you scroll. Styles Live Preview; reading view is unstyled,
 * as before.
 */
import { noteTheme } from "./_note-theme";

export default noteTheme(`
/* Aged map paper on a wooden desk with grid lines and compass-rose motifs */

@import url('https://fonts.googleapis.com/css2?family=Almendra:ital,wght@0,400;0,700;1,400&family=Sorts+Mill+Goudy:ital@0;1&display=swap');

/* ── Shared variables ── */
:root {
    --cart-paper: #f0e6c8;
    --cart-grid: rgba(139, 109, 70, 0.12);
    --cart-ink: #3b2e1e;
    --cart-ink-bold: #1a0f05;
    --cart-ink-light: #6b5234;
    --cart-water: #2a6e6e;
    --cart-border: #8b6d46;
    --cart-wood: #3a2510;
    --cart-noise: url(data:image/png;base64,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);
    /* Compass rose SVG watermark */
    --cart-compass: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200' opacity='0.06'%3E%3Ccircle cx='100' cy='100' r='90' fill='none' stroke='%238b6d46' stroke-width='1'/%3E%3Ccircle cx='100' cy='100' r='70' fill='none' stroke='%238b6d46' stroke-width='0.5'/%3E%3Cpolygon points='100,15 108,85 100,70 92,85' fill='%238b6d46'/%3E%3Cpolygon points='100,185 108,115 100,130 92,115' fill='%238b6d46'/%3E%3Cpolygon points='15,100 85,92 70,100 85,108' fill='%238b6d46'/%3E%3Cpolygon points='185,100 115,92 130,100 115,108' fill='%238b6d46'/%3E%3Ctext x='100' y='12' text-anchor='middle' font-size='10' fill='%238b6d46'%3EN%3C/text%3E%3Ctext x='100' y='198' text-anchor='middle' font-size='10' fill='%238b6d46'%3ES%3C/text%3E%3Ctext x='6' y='104' text-anchor='middle' font-size='10' fill='%238b6d46'%3EW%3C/text%3E%3Ctext x='194' y='104' text-anchor='middle' font-size='10' fill='%238b6d46'%3EE%3C/text%3E%3C/svg%3E");
}

/* ══════════════════════════════════════════
   PANE BACKGROUND — wooden desk
   ══════════════════════════════════════════ */

.workspace-leaf-content.cartographer {
    background:
        repeating-linear-gradient(
            90deg,
            transparent 0px, transparent 60px,
            rgba(0,0,0,0.03) 60px, rgba(0,0,0,0.03) 61px
        ),
        linear-gradient(180deg,
            #3a2510 0%, #4a3520 30%, #3a2510 60%, #2a1a0a 100%
        ) !important;
}

/* ══════════════════════════════════════════
   SOURCE / LIVE-PREVIEW MODE
   ══════════════════════════════════════════ */

/* Sepia caret */
:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .cm-content,
:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .cm-scroller,
:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .cm-editor,
:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) {
    caret-color: var(--cart-ink) !important;
}

/* Thin pen cursor */
:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .cm-cursor {
    border-left: 1.5px solid var(--cart-ink) !important;
    width: 2px;
}

/* Transparent editor background */
:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .cm-editor {
    background: transparent !important;
    position: relative;
    z-index: 1;
}

/* Font and text color */
:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .cm-scroller {
    font: normal normal normal 100%/1.7 'Sorts Mill Goudy', 'Palatino Linotype', serif;
    color: var(--cart-ink) !important;
    padding: 2em 4em !important;
}

/* Main map-paper shape */
:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .cm-sizer {
    position: relative;
    max-width: min(var(--file-line-width), calc(100% - 4em));
}

:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .cm-sizer::before {
    content: "";
    position: absolute;
    top: -6em;
    bottom: -2em;
    left: -2.7em;
    right: -3em;
    z-index: -1;
    background-color: var(--cart-paper);
    background-image:
        /* Grid lines */
        repeating-linear-gradient(
            0deg,
            transparent 0px, transparent 39px,
            var(--cart-grid) 39px, var(--cart-grid) 40px
        ),
        repeating-linear-gradient(
            90deg,
            transparent 0px, transparent 39px,
            var(--cart-grid) 39px, var(--cart-grid) 40px
        ),
        /* Compass rose watermark */
        var(--cart-compass),
        /* Edge aging */
        linear-gradient(to right, rgba(101, 67, 33, 0.2), transparent 80px),
        linear-gradient(to left, rgba(101, 67, 33, 0.2), transparent 80px),
        /* Paper grain */
        var(--cart-noise);
    background-position: 0 0, 0 0, center center, 0 0, 0 0, 0 0;
    background-size: auto, auto, 300px 300px, auto, auto, auto;
    background-blend-mode: normal, normal, normal, normal, normal, multiply;
    background-repeat: repeat, repeat, no-repeat, repeat, repeat, repeat;
    box-shadow:
        3px 4px 15px rgba(0, 0, 0, 0.6),
        0 0 80px rgba(101, 67, 33, 0.3) inset;
    /* Slightly rotated for a casual desk feel */
    transform: rotate(-0.3deg);
}

/* Pin/tack at the top */
:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .cm-sizer::after {
    content: "";
    position: absolute;
    top: -5.5em;
    left: 50%;
    transform: translateX(-50%);
    width: 16px;
    height: 16px;
    z-index: 2;
    border-radius: 50%;
    background: radial-gradient(circle at 40% 35%,
        #d4a44a 0%, #b8862d 40%, #8a6420 100%
    );
    box-shadow:
        0 2px 4px rgba(0, 0, 0, 0.5),
        inset 0 1px 2px rgba(255, 255, 255, 0.3);
}

/* ══════════════════════════════════════════
   FRONTMATTER PROPERTIES
   ══════════════════════════════════════════ */

:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .metadata-properties {
    font-family: 'Sorts Mill Goudy', serif;
    color: var(--cart-ink);
}

:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .metadata-properties-heading,
:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .metadata-properties-title {
    font-family: 'Almendra', serif;
    color: var(--cart-border);
}

:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .metadata-property-key .metadata-property-key-input {
    color: var(--cart-ink-light);
    font-style: italic;
}

:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .metadata-property-value .metadata-input-text,
:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .metadata-property-value input,
:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .metadata-property-value select,
:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .metadata-property-value textarea {
    color: var(--cart-ink);
}

:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .metadata-add-button {
    color: var(--cart-border);
    opacity: 0.5;
}

/* ══════════════════════════════════════════
   TYPOGRAPHY
   ══════════════════════════════════════════ */

:is(.cartographer .markdown-source-view, .markdown-source-view.cartographer) h1,
:is(.cartographer .markdown-source-view, .markdown-source-view.cartographer) h2,
:is(.cartographer .markdown-source-view, .markdown-source-view.cartographer) h3 {
    font-family: 'Almendra', serif;
    color: var(--cart-ink);
    text-align: left;
    margin: 0.5em 0;
    border-bottom: 1px solid var(--cart-grid);
    padding-bottom: 0.2em;
}

:is(.cartographer .markdown-source-view, .markdown-source-view.cartographer) h1 { font-size: 2em; }
:is(.cartographer .markdown-source-view, .markdown-source-view.cartographer) h2 { font-size: 1.6em; }
:is(.cartographer .markdown-source-view, .markdown-source-view.cartographer) h3 { font-size: 1.3em; }

:is(.cartographer .markdown-source-view, .markdown-source-view.cartographer) p {
    font-size: 1.15em;
    line-height: 1.65;
    text-align: left;
    margin-bottom: 1em;
}

/* ── Links (water/ocean blue-teal) ── */
:is(.cartographer .markdown-source-view, .markdown-source-view.cartographer) a,
:is(.cartographer .markdown-source-view, .markdown-source-view.cartographer) .cm-hmd-internal-link {
    color: var(--cart-water);
    text-decoration-style: dashed;
    text-decoration-color: rgba(42, 110, 110, 0.4);
}

:is(.cartographer .markdown-source-view, .markdown-source-view.cartographer) strong,
:is(.cartographer .markdown-source-view, .markdown-source-view.cartographer) .cm-strong {
    color: var(--cart-ink-bold);
}

:is(.cartographer .markdown-source-view, .markdown-source-view.cartographer) em,
:is(.cartographer .markdown-source-view, .markdown-source-view.cartographer) .cm-em {
    color: var(--cart-ink-light);
}

/* ── Horizontal rules as dashed survey lines ── */
:is(.cartographer .markdown-source-view, .markdown-source-view.cartographer) hr {
    border: none;
    border-top: 1.5px dashed var(--cart-border);
    margin: 1.5em 2em;
    opacity: 0.5;
}

/* ── Coordinate-style numerals on h2 ── */
:is(.cartographer .markdown-source-view, .markdown-source-view.cartographer) .HyperMD-header-2.cm-line {
    position: relative;
}

:is(.cartographer .markdown-source-view, .markdown-source-view.cartographer) .HyperMD-header-2.cm-line.jsc-h2::before {
    content: "§" var(--jsc-num);
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    font-family: 'Sorts Mill Goudy', serif;
    font-size: 1rem;
    color: rgba(139, 109, 70, 0.35);
    pointer-events: none;
}

/* ── Banner image fix ── */
:is(.cartographer .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.cartographer) .banner-image:not(:empty) {
    z-index: 10;
    max-width: min(var(--file-line-width), calc(100% - 5em));
    margin: 25px auto;
    left: 0;
    right: 0;
    top: 22px;
    max-height: 500px;
    mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
    -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
}
`);
