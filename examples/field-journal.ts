/*
 * ✦ field-journal ✦ — Naturalist's Field Journal
 * Lined notebook paper with handwriting fonts, red margin, and botanical watermarks
 *
 * Use in a note:     jsclasses: field-journal
 *
 * Ported from the note_field_journal.css snippet. Level-2 headings are numbered by the
 * script from the whole note (see _note-theme.ts), so the numerals no longer
 * restart when you scroll. Styles Live Preview; reading view is unstyled,
 * as before.
 */
import { noteTheme } from "./_note-theme";

export default noteTheme(`
/* Lined notebook paper with handwriting fonts, red margin, and botanical watermarks */

@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=Patrick+Hand&display=swap');

/* ── Shared variables ── */
:root {
    --fj-paper: #faf8f0;
    --fj-lines: rgba(90, 120, 160, 0.15);
    --fj-margin: rgba(200, 60, 60, 0.25);
    --fj-ink: #1a2a3a;
    --fj-ink-bold: #0a1520;
    --fj-ink-light: #3a5060;
    --fj-green: #2a6040;
    --fj-green-light: rgba(42, 96, 64, 0.15);
    --fj-pencil: #444;
    --fj-noise: url(data:image/png;base64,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);
    /* Fern leaf watermark */
    --fj-leaf: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='300' viewBox='0 0 200 300' opacity='0.04'%3E%3Cpath d='M100,280 Q95,250 100,220 Q80,230 60,240 Q85,220 100,210 Q90,200 70,190 Q90,190 100,195 Q95,170 100,150 Q85,165 65,175 Q85,155 100,145 Q90,130 75,120 Q92,125 100,135 Q97,110 100,90 Q88,105 75,115 Q90,95 100,85 Q95,65 100,40 Q105,65 100,85 Q110,95 125,115 Q112,105 100,90 Q103,110 100,135 Q108,125 125,120 Q110,130 100,145 Q115,155 135,175 Q115,165 100,150 Q105,170 100,195 Q110,190 130,190 Q110,200 100,210 Q115,220 140,240 Q120,230 100,220 Q105,250 100,280' fill='none' stroke='%232a6040' stroke-width='1.5'/%3E%3C/svg%3E");
}

/* ══════════════════════════════════════════
   PANE BACKGROUND — camp table / dark forest
   ══════════════════════════════════════════ */

.workspace-leaf-content.field-journal {
    background: radial-gradient(ellipse at center, #2a3a2a 0%, #141e14 100%) !important;
}

/* ══════════════════════════════════════════
   SOURCE / LIVE-PREVIEW MODE
   ══════════════════════════════════════════ */

/* Dark ink caret */
:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .cm-content,
:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .cm-scroller,
:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .cm-editor,
:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) {
    caret-color: var(--fj-ink) !important;
}

/* Pencil cursor */
:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .cm-cursor {
    border-left: none !important;
    width: 6px;
    margin-left: -2px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='6' height='24' viewBox='0 0 6 24'%3E%3Crect x='1' y='0' width='4' height='18' rx='0.5' fill='%23e8c840'/%3E%3Cpolygon points='1,18 3,24 5,18' fill='%23444'/%3E%3Crect x='1.5' y='0' width='3' height='3' rx='0.3' fill='%23c8a830'/%3E%3C/svg%3E");
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center bottom;
}

/* Transparent editor background */
:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .cm-editor {
    background: transparent !important;
    position: relative;
    z-index: 1;
}

/* Font and text color */
:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .cm-scroller {
    font: normal normal normal 105%/1.8 'Patrick Hand', 'Comic Sans MS', cursive;
    color: var(--fj-ink) !important;
    padding: 2em 4em !important;
}

/* Main journal page shape */
:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .cm-sizer {
    position: relative;
    max-width: min(var(--file-line-width), calc(100% - 4em));
}

:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .cm-sizer::before {
    content: "";
    position: absolute;
    top: -6em;
    bottom: -2em;
    left: -2.7em;
    right: -3em;
    z-index: -1;
    background-color: var(--fj-paper);
    background-image:
        /* Horizontal ruled lines */
        repeating-linear-gradient(
            to bottom,
            transparent 0px, transparent 31px,
            var(--fj-lines) 31px, var(--fj-lines) 32px
        ),
        /* Red margin line */
        linear-gradient(to right,
            transparent 60px,
            var(--fj-margin) 60px, var(--fj-margin) 62px,
            transparent 62px
        ),
        /* Fern leaf watermark */
        var(--fj-leaf),
        /* Paper texture */
        var(--fj-noise);
    background-position: 0 8px, 0 0, 75% 50%, 0 0;
    background-size: auto, auto, 200px 300px, auto;
    background-repeat: repeat, repeat, no-repeat, repeat;
    background-blend-mode: normal, normal, normal, multiply;
    box-shadow:
        2px 3px 12px rgba(0, 0, 0, 0.4),
        0 0 40px rgba(42, 96, 64, 0.1) inset;
    border-radius: 2px;
}

/* Spiral binding holes on the left */
:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .cm-sizer::after {
    content: "";
    position: absolute;
    top: -4em;
    bottom: -1em;
    left: -2.2em;
    width: 20px;
    z-index: 1;
    background-image: repeating-linear-gradient(
        to bottom,
        transparent 0px,
        transparent 36px,
        rgba(0,0,0,0) 36px,
        rgba(0,0,0,0) 40px
    );
    /* Spiral ring holes */
    background:
        repeating-radial-gradient(
            circle at 0px 0px,
            transparent 0px, transparent 4px,
            rgba(120, 120, 120, 0.3) 4px, rgba(120, 120, 120, 0.3) 5px,
            transparent 5px
        );
    background-size: 10px 40px;
    background-position: 5px 10px;
}

/* ══════════════════════════════════════════
   FRONTMATTER PROPERTIES
   ══════════════════════════════════════════ */

:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .metadata-properties {
    font-family: 'Patrick Hand', cursive;
    color: var(--fj-ink);
}

:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .metadata-properties-heading,
:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .metadata-properties-title {
    font-family: 'Caveat', cursive;
    font-weight: 700;
    color: var(--fj-green);
}

:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .metadata-property-key .metadata-property-key-input {
    color: var(--fj-ink-light);
    font-style: italic;
}

:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .metadata-property-value .metadata-input-text,
:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .metadata-property-value input,
:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .metadata-property-value select,
:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .metadata-property-value textarea {
    color: var(--fj-ink);
}

:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .metadata-add-button {
    color: var(--fj-green);
    opacity: 0.5;
}

/* ══════════════════════════════════════════
   TYPOGRAPHY
   ══════════════════════════════════════════ */

:is(.field-journal .markdown-source-view, .markdown-source-view.field-journal) h1,
:is(.field-journal .markdown-source-view, .markdown-source-view.field-journal) h2,
:is(.field-journal .markdown-source-view, .markdown-source-view.field-journal) h3 {
    font-family: 'Caveat', cursive;
    font-weight: 700;
    color: var(--fj-ink);
    text-align: left;
    margin: 0.4em 0;
    text-decoration: underline;
    text-decoration-color: var(--fj-lines);
    text-underline-offset: 4px;
}

:is(.field-journal .markdown-source-view, .markdown-source-view.field-journal) h1 { font-size: 2.2em; }
:is(.field-journal .markdown-source-view, .markdown-source-view.field-journal) h2 { font-size: 1.8em; }
:is(.field-journal .markdown-source-view, .markdown-source-view.field-journal) h3 { font-size: 1.5em; }

:is(.field-journal .markdown-source-view, .markdown-source-view.field-journal) p {
    font-size: 1.15em;
    line-height: 1.7;
    text-align: left;
    margin-bottom: 0.8em;
}

/* ── Links (botanical green) ── */
:is(.field-journal .markdown-source-view, .markdown-source-view.field-journal) a,
:is(.field-journal .markdown-source-view, .markdown-source-view.field-journal) .cm-hmd-internal-link {
    color: var(--fj-green);
    text-decoration-color: var(--fj-green-light);
}

:is(.field-journal .markdown-source-view, .markdown-source-view.field-journal) strong,
:is(.field-journal .markdown-source-view, .markdown-source-view.field-journal) .cm-strong {
    color: var(--fj-ink-bold);
}

:is(.field-journal .markdown-source-view, .markdown-source-view.field-journal) em,
:is(.field-journal .markdown-source-view, .markdown-source-view.field-journal) .cm-em {
    color: var(--fj-ink-light);
}

/* ── Horizontal rules as sketchy wavy lines ── */
:is(.field-journal .markdown-source-view, .markdown-source-view.field-journal) hr {
    border: none;
    height: 8px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='8' viewBox='0 0 200 8'%3E%3Cpath d='M0,4 Q10,1 20,4 Q30,7 40,4 Q50,1 60,4 Q70,7 80,4 Q90,1 100,4 Q110,7 120,4 Q130,1 140,4 Q150,7 160,4 Q170,1 180,4 Q190,7 200,4' fill='none' stroke='%23444' stroke-width='0.8' opacity='0.3'/%3E%3C/svg%3E");
    background-repeat: repeat-x;
    background-position: center;
    margin: 1em 0;
}

/* ── Page number style numerals on h2 ── */
:is(.field-journal .markdown-source-view, .markdown-source-view.field-journal) .HyperMD-header-2.cm-line {
    position: relative;
}

:is(.field-journal .markdown-source-view, .markdown-source-view.field-journal) .HyperMD-header-2.cm-line.jsc-h2::after {
    content: "p. " var(--jsc-num);
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    font-family: 'Caveat', cursive;
    font-size: 0.9rem;
    color: rgba(26, 42, 58, 0.25);
    pointer-events: none;
}

/* ── Banner image fix ── */
:is(.field-journal .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.field-journal) .banner-image:not(:empty) {
    z-index: 10;
    max-width: min(var(--file-line-width), calc(100% - 5em));
    margin: 25px auto;
    left: 0;
    right: 0;
    top: 22px;
    max-height: 500px;
    border: 3px solid var(--fj-paper);
    box-shadow: 1px 1px 4px rgba(0,0,0,0.3);
    transform: rotate(-0.5deg);
}
`);
