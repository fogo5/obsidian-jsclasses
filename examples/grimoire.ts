/*
 * ✦ grimoire ✦ — Arcane Grimoire
 * Dark leather-bound spellbook with gold text and glowing arcane accents
 *
 * Use in a note:     jsclasses: grimoire
 *
 * Ported from the note_grimoire.css snippet. Level-2 headings are numbered by the
 * script from the whole note (see _note-theme.ts), so the numerals no longer
 * restart when you scroll. Styles Live Preview; reading view is unstyled,
 * as before.
 */
import { noteTheme } from "./_note-theme";

export default noteTheme(`
/* Dark leather-bound spellbook with gold text and glowing arcane accents */

@import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Spectral:ital,wght@0,400;0,600;1,400&display=swap');

/* ── Shared variables ── */
:root {
    --grim-bg: #1a1225;
    --grim-leather: #2a1f3d;
    --grim-gold: #c9a84c;
    --grim-gold-dim: rgba(201, 168, 76, 0.6);
    --grim-ink: #d4c4a0;
    --grim-ink-bold: #e8c44a;
    --grim-ink-light: #b8a070;
    --grim-purple: #7b5ea7;
    --grim-glow: rgba(147, 112, 219, 0.2);
    --grim-noise: url(data:image/png;base64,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);
}

/* ══════════════════════════════════════════
   PANE BACKGROUND — dark surface behind the grimoire
   ══════════════════════════════════════════ */

.workspace-leaf-content.grimoire {
    background: radial-gradient(ellipse at center, #2a1f3d 0%, #0d0a14 100%) !important;
}

/* ══════════════════════════════════════════
   SOURCE / LIVE-PREVIEW MODE
   ══════════════════════════════════════════ */

/* Gold caret */
:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .cm-content,
:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .cm-scroller,
:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .cm-editor,
:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) {
    caret-color: var(--grim-gold) !important;
}

/* Glowing magical cursor */
:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .cm-cursor {
    border-left: 2px solid var(--grim-gold) !important;
    box-shadow: 0 0 8px var(--grim-gold), 0 0 16px var(--grim-glow);
    width: 2px;
}

/* Transparent editor background */
:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .cm-editor {
    background: transparent !important;
    position: relative;
    z-index: 1;
}

/* Font and text color */
:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .cm-scroller {
    font: normal normal normal 100%/1.75 'Spectral', Georgia, serif;
    color: var(--grim-ink) !important;
    padding: 2em 4em !important;
}

/* Main grimoire page shape */
:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .cm-sizer {
    position: relative;
    max-width: min(var(--file-line-width), calc(100% - 4em));
}

:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .cm-sizer::before {
    content: "";
    position: absolute;
    top: -6em;
    bottom: -2em;
    left: -2.7em;
    right: -3em;
    z-index: -1;
    background-color: var(--grim-leather);
    background-image:
        /* spine shadow on left */
        linear-gradient(to right, rgba(0, 0, 0, 0.5), transparent 40px),
        /* edge shadow on right */
        linear-gradient(to left, rgba(0, 0, 0, 0.3), transparent 30px),
        /* arcane border glow */
        linear-gradient(to right, var(--grim-glow), transparent 3px),
        linear-gradient(to left, var(--grim-glow), transparent 3px),
        /* leather grain */
        var(--grim-noise);
    background-blend-mode: normal, normal, normal, normal, soft-light;
    box-shadow:
        2px 3px 20px rgba(0, 0, 0, 0.8),
        0 0 60px rgba(75, 0, 130, 0.2) inset,
        0 0 1px rgba(201, 168, 76, 0.3);
    border: 1px solid rgba(201, 168, 76, 0.15);
    border-radius: 2px;
}

/* Spine binding marks on left */
:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .cm-sizer::after {
    content: "";
    position: absolute;
    top: -4em;
    bottom: -1em;
    left: -2.7em;
    width: 8px;
    z-index: 0;
    background: repeating-linear-gradient(
        to bottom,
        transparent 0px,
        transparent 40px,
        rgba(201, 168, 76, 0.2) 40px,
        rgba(201, 168, 76, 0.2) 42px,
        transparent 42px,
        transparent 80px
    );
}

/* ══════════════════════════════════════════
   FRONTMATTER PROPERTIES
   ══════════════════════════════════════════ */

:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .metadata-properties {
    font-family: 'Spectral', serif;
    color: var(--grim-ink);
}

:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .metadata-properties-heading,
:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .metadata-properties-title {
    font-family: 'Cinzel Decorative', serif;
    color: var(--grim-gold-dim);
}

:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .metadata-property-key .metadata-property-key-input {
    color: var(--grim-purple);
    font-style: italic;
}

:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .metadata-property-value .metadata-input-text,
:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .metadata-property-value input,
:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .metadata-property-value select,
:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .metadata-property-value textarea {
    color: var(--grim-ink);
}

:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .metadata-add-button {
    color: var(--grim-gold-dim);
    opacity: 0.5;
}

/* ══════════════════════════════════════════
   TYPOGRAPHY
   ══════════════════════════════════════════ */

:is(.grimoire .markdown-source-view, .markdown-source-view.grimoire) h1,
:is(.grimoire .markdown-source-view, .markdown-source-view.grimoire) h2,
:is(.grimoire .markdown-source-view, .markdown-source-view.grimoire) h3 {
    font-family: 'Cinzel Decorative', serif;
    color: var(--grim-gold);
    text-align: center;
    margin: 0.5em 0;
    text-shadow: 0 0 20px var(--grim-glow), 0 0 40px rgba(147, 112, 219, 0.1);
}

:is(.grimoire .markdown-source-view, .markdown-source-view.grimoire) h1 { font-size: 2em; }
:is(.grimoire .markdown-source-view, .markdown-source-view.grimoire) h2 { font-size: 1.6em; }
:is(.grimoire .markdown-source-view, .markdown-source-view.grimoire) h3 { font-size: 1.3em; }

:is(.grimoire .markdown-source-view, .markdown-source-view.grimoire) p {
    font-size: 1.15em;
    line-height: 1.7;
    text-align: justify;
    margin-bottom: 1em;
}

/* ── Links & emphasis ── */
:is(.grimoire .markdown-source-view, .markdown-source-view.grimoire) a,
:is(.grimoire .markdown-source-view, .markdown-source-view.grimoire) .cm-hmd-internal-link {
    color: var(--grim-purple);
    text-decoration-color: rgba(123, 94, 167, 0.4);
    text-shadow: 0 0 8px rgba(123, 94, 167, 0.2);
}

:is(.grimoire .markdown-source-view, .markdown-source-view.grimoire) strong,
:is(.grimoire .markdown-source-view, .markdown-source-view.grimoire) .cm-strong {
    color: var(--grim-ink-bold);
    text-shadow: 0 0 6px rgba(232, 196, 74, 0.15);
}

:is(.grimoire .markdown-source-view, .markdown-source-view.grimoire) em,
:is(.grimoire .markdown-source-view, .markdown-source-view.grimoire) .cm-em {
    color: #c4a882;
    font-style: italic;
}

/* ── Horizontal rules as glowing arcane dividers ── */
@keyframes grim-pulse {
    0%, 100% { opacity: 0.6; box-shadow: 0 0 8px var(--grim-glow); }
    50% { opacity: 1; box-shadow: 0 0 16px var(--grim-glow), 0 0 30px rgba(147, 112, 219, 0.15); }
}

:is(.grimoire .markdown-source-view, .markdown-source-view.grimoire) hr {
    border: none;
    height: 1px;
    background: linear-gradient(
        to right,
        transparent,
        var(--grim-gold-dim) 20%,
        var(--grim-gold) 50%,
        var(--grim-gold-dim) 80%,
        transparent
    );
    margin: 1.5em 3em;
    animation: grim-pulse 3s ease-in-out infinite;
}

/* ── Arcane chapter glyphs on h2 ── */
:is(.grimoire .markdown-source-view, .markdown-source-view.grimoire) .HyperMD-header-2.cm-line {
    position: relative;
}

:is(.grimoire .markdown-source-view, .markdown-source-view.grimoire) .HyperMD-header-2.cm-line.jsc-h2::before {
    content: var(--jsc-roman);
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    z-index: -1;
    font-family: 'Cinzel Decorative', serif;
    font-size: 4rem;
    line-height: 1;
    color: rgba(147, 112, 219, 0.1);
    text-shadow: 0 0 20px rgba(147, 112, 219, 0.15);
    pointer-events: none;
}

/* ── Banner image fix ── */
:is(.grimoire .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.grimoire) .banner-image:not(:empty) {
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
