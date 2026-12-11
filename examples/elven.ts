/*
 * ✦ elven ✦ — Elven Manuscript
 * Ethereal, luminous parchment with flowing calligraphy, moonlight glow, and starfield
 *
 * Use in a note:     jsclasses: elven
 *
 * Ported from the note_elven.css snippet. Level-2 headings are numbered by the
 * script from the whole note (see _note-theme.ts), so the numerals no longer
 * restart when you scroll. Styles Live Preview; reading view is unstyled,
 * as before.
 */
import { noteTheme } from "./_note-theme";

export default noteTheme(`
/* Ethereal, luminous parchment with flowing calligraphy, moonlight glow, and starfield */

@import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap');

/* ── Shared variables ── */
:root {
    --elven-paper: #e8eaf0;
    --elven-silver: #c0c8d8;
    --elven-ink: #2a3050;
    --elven-ink-bold: #c0c8e0;
    --elven-ink-light: #4a5578;
    --elven-glow: rgba(180, 200, 240, 0.3);
    --elven-blue: #6080c0;
    --elven-star: rgba(220, 230, 255, 0.8);
    --elven-vine: rgba(100, 140, 100, 0.15);
    --elven-noise: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAUVBMVEWFhYWDg4N3d3dtbW17e3t1dXWBgYGHh4d5eXlzc3OLi4ubm5uVlZWPj4+NjY19fX2JiYl/f39ra2uRkZGZmZlpaWmXl5dvb29xcXGTk5NnZ2c8TV1mAAAAG3RSTlNAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAvEOwtAAAFVklEQVR4XpWWB67c2BUFb3g557T/hRo9/WUMZHlgr4Bg8Z4qQgQJlHI4A8SzFVrapvmTF9O7dmYRFZ60YiBhJRCgh1FYhiLAmdvX0CzTOpNE77ME0Zty/nWWzchDtiqrmQDeuv3powQ5ta2eN0FY0InkqDD73lT9c9lEzwUNqgFHs9VQce3TVClFCQrSTfOiYkVJQBmpbq2L6iZavPnAPcoU0dSw0SUTqz/GtrGuXfbyyBniKykOWQWGqwwMA7QiYAxi+IlPdqo+hYHnUt5ZPfnsHJyNiDtnpJyayNBkF6cWoYGAMY92U2hXHF/C1M8uP/ZtYdiuj26UdAdQQSXQErwSOMzt/XWRWAz5GuSBIkwG1H3FabJ2OsUOUhGC6tK4EMtJO0ttC6IBD3kM0ve0tJwMdSfjZo+EEISaeTr9P3wYrGjXqyC1krcKdhMpxEnt5JetoulscpyzhXN5FRpuPHvbeQaKxFAEB6EN+cYN6xD7RYGpXpNndMmZgM5Dcs3YSNFDHUo2LGfZuukSWyUYirJAdYbF3MfqEKmjM+I2EfhA94iG3L7uKrR+GdWD73ydlIB+6hgref1QTlmgmbM3/LeX5GI1Ux1RWpgxpLuZ2+I+IjzZ8wqE4nilvQdkUdfhzI5QDWy+kw5Wgg2pGpeEVeCCA7b85BO3F9DzxB3cdqvBzWcmzbyMiqhzuYqtHRVG2y4x+KOlnyqla8AoWWpuBoYRxzXrfKuILl6SfiWCbjxoZJUaCBj1CjH7GIaDbc9kqBY3W/Rgjda1iqQcOJu2WW+76pZC9QG7M00dffe9hNnseupFL53r8F7YHSwJWUKP2q+k7RdsxyOB11n0xtOvnW4irMMFNV4H0uqwS5ExsmP9AxbDTc9JwgneAT5vTiUSm1E7BSflSt3bfa1tv8Di3R8n3Af7MNWzs49hmauE2wP+ttrq+AsWpFG2awvsuOqbipWHgtuvuaAE+A1Z/7gC9hesnr+7wqCwG8c5yAg3AL1fm8T9AZtp/bbJGwl1pNrE7RuOX7PeMRUERVaPpEs+yqeoSmuOlokqw49pgomjLeh7icHNlG19yjs6XXOMedYm5xH2YxpV2tc0Ro2jJfxC50ApuxGob7lMsxfTbeUv07TyYxpeLucEH1gNd4IKH2LAg5TdVhlCafZvpskfncCfx8pOhJzd76bJWeYFnFciwcYfubRc12Ip/ppIhA1/mSZ/RxjFDrJC5xifFjJpY2Xl5zXdguFqYyTR1zSp1Y9p+tktDYYSNflcxI0iyO4TPBdlRcpeqjK/piF5bklq77VSEaA+z8qmJTFzIWiitbnzR794USKBUaT0NTEsVjZqLaFVqJoPN9ODG70IPbfBHKK+/q/AWR0tJzYHRULOa4MP+W/HfGadZUbfw177G7j/OGbIs8TahLyynl4X4RinF793Oz+BU0saXtUHrVBFT/DnA3ctNPoGbs4hRIjTok8i+algT1lTHi4SxFvONKNrgQFAq2/gFnWMXgwffgYMJpiKYkmW3tTg3ZQ9Jq+f8XN+A5eeUKHWvJWJ2sgJ1Sop+wwhqFVijqWaJhwtD8MNlSBeWNNWTa5Z5kPZw5+LbVT99wqTdx29lMUH4OIG/D86ruKEauBjvH5xy6um/Sfj7ei6UUVk4AIl3MyD4MSSTOFgSwsH/QJWaQ5as7ZcmgBZkzjjU1UrQ74ci1gWBCSGHtuV1H2mhSnO3Wp/3fEV5a+4wz//6qy8JxjZsmxxy5+4w9CDNJY09T072iKG0EnOS0arEYgXqYnXcYHwjTtUNAcMelOd4xpkoqiTYICWFq0JSiPfPDQdnt+4/wuqcXY47QILbgAAAABJRU5ErkJggg==);
    /* Vine/leaf border SVG */
    --elven-vine-border: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='30' height='400' viewBox='0 0 30 400' opacity='0.12'%3E%3Cpath d='M15,0 Q20,20 15,40 Q10,60 15,80 Q20,100 15,120 Q10,140 15,160 Q20,180 15,200 Q10,220 15,240 Q20,260 15,280 Q10,300 15,320 Q20,340 15,360 Q10,380 15,400' fill='none' stroke='%23648c64' stroke-width='1'/%3E%3Cellipse cx='22' cy='40' rx='6' ry='10' fill='%23648c64' transform='rotate(30 22 40)' opacity='0.6'/%3E%3Cellipse cx='8' cy='120' rx='6' ry='10' fill='%23648c64' transform='rotate(-20 8 120)' opacity='0.5'/%3E%3Cellipse cx='22' cy='200' rx='5' ry='9' fill='%23648c64' transform='rotate(25 22 200)' opacity='0.6'/%3E%3Cellipse cx='8' cy='280' rx='6' ry='10' fill='%23648c64' transform='rotate(-30 8 280)' opacity='0.5'/%3E%3Cellipse cx='22' cy='360' rx='5' ry='9' fill='%23648c64' transform='rotate(20 22 360)' opacity='0.6'/%3E%3C/svg%3E");
}

/* ══════════════════════════════════════════
   PANE BACKGROUND — midnight sky with stars
   ══════════════════════════════════════════ */

.workspace-leaf-content.elven {
    background:
        /* Scattered stars */
        radial-gradient(1px 1px at 10% 15%, var(--elven-star), transparent),
        radial-gradient(1px 1px at 25% 35%, var(--elven-star), transparent),
        radial-gradient(1.5px 1.5px at 40% 8%, var(--elven-star), transparent),
        radial-gradient(1px 1px at 55% 42%, var(--elven-star), transparent),
        radial-gradient(1px 1px at 70% 18%, var(--elven-star), transparent),
        radial-gradient(1.5px 1.5px at 85% 30%, var(--elven-star), transparent),
        radial-gradient(1px 1px at 15% 65%, var(--elven-star), transparent),
        radial-gradient(1px 1px at 35% 78%, var(--elven-star), transparent),
        radial-gradient(1.5px 1.5px at 50% 55%, var(--elven-star), transparent),
        radial-gradient(1px 1px at 65% 88%, var(--elven-star), transparent),
        radial-gradient(1px 1px at 80% 70%, var(--elven-star), transparent),
        radial-gradient(1.5px 1.5px at 92% 50%, var(--elven-star), transparent),
        radial-gradient(1px 1px at 5% 90%, var(--elven-star), transparent),
        radial-gradient(1px 1px at 45% 95%, var(--elven-star), transparent),
        radial-gradient(1px 1px at 75% 5%, var(--elven-star), transparent),
        /* Midnight sky */
        radial-gradient(ellipse at center, #1a2040 0%, #0a0e1a 100%) !important;
}

/* ══════════════════════════════════════════
   SOURCE / LIVE-PREVIEW MODE
   ══════════════════════════════════════════ */

/* Silver caret */
:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .cm-content,
:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .cm-scroller,
:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .cm-editor,
:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) {
    caret-color: var(--elven-blue) !important;
}

/* Soft glowing cursor */
:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .cm-cursor {
    border-left: 2px solid var(--elven-silver) !important;
    box-shadow: 0 0 6px var(--elven-glow), 0 0 12px rgba(180, 200, 240, 0.15);
    width: 2px;
}

/* Transparent editor background */
:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .cm-editor {
    background: transparent !important;
    position: relative;
    z-index: 1;
}

/* Font and text color */
:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .cm-scroller {
    font: normal normal normal 105%/1.85 'Cormorant Garamond', 'Palatino Linotype', serif;
    color: var(--elven-ink) !important;
    padding: 2em 4em !important;
}

/* Main elven manuscript shape */
:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .cm-sizer {
    position: relative;
    max-width: min(var(--file-line-width), calc(100% - 4em));
}

:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .cm-sizer::before {
    content: "";
    position: absolute;
    top: -6em;
    bottom: -2em;
    left: -2.7em;
    right: -3em;
    z-index: -1;
    background-color: var(--elven-paper);
    background-image:
        /* Vine border left */
        var(--elven-vine-border),
        /* Vine border right (mirrored) */
        var(--elven-vine-border),
        /* Soft moonlight glow from above */
        radial-gradient(ellipse at 50% 0%, var(--elven-glow), transparent 60%),
        /* Translucent paper feel */
        linear-gradient(to right, rgba(180, 200, 240, 0.05), transparent 60px),
        linear-gradient(to left, rgba(180, 200, 240, 0.05), transparent 60px),
        /* Paper texture */
        var(--elven-noise);
    background-position:
        -5px 0, calc(100% + 5px) 0,
        center top, 0 0, 0 0, 0 0;
    background-size:
        30px auto, 30px auto,
        100% 200px, auto, auto, auto;
    background-repeat:
        repeat-y, repeat-y,
        no-repeat, repeat, repeat, repeat;
    background-blend-mode: normal, normal, normal, normal, normal, soft-light;
    box-shadow:
        2px 3px 15px rgba(0, 0, 0, 0.4),
        0 0 80px rgba(180, 200, 240, 0.1) inset,
        0 0 2px rgba(180, 200, 240, 0.2);
    border: 1px solid rgba(180, 200, 240, 0.2);
    border-radius: 1px;
}

/* Subtle silver inner border */
:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .cm-sizer::after {
    content: "";
    position: absolute;
    top: -5em;
    bottom: -1em;
    left: -1.7em;
    right: -2em;
    z-index: -1;
    border: 1px solid rgba(192, 200, 216, 0.15);
    border-radius: 1px;
    pointer-events: none;
}

/* ══════════════════════════════════════════
   FRONTMATTER PROPERTIES
   ══════════════════════════════════════════ */

:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .metadata-properties {
    font-family: 'Cormorant Garamond', serif;
    color: var(--elven-ink);
}

:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .metadata-properties-heading,
:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .metadata-properties-title {
    font-family: 'Great Vibes', cursive;
    color: var(--elven-blue);
    font-size: 1.2em;
}

:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .metadata-property-key .metadata-property-key-input {
    color: var(--elven-ink-light);
    font-style: italic;
}

:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .metadata-property-value .metadata-input-text,
:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .metadata-property-value input,
:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .metadata-property-value select,
:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .metadata-property-value textarea {
    color: var(--elven-ink);
}

:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .metadata-add-button {
    color: var(--elven-blue);
    opacity: 0.4;
}

/* ══════════════════════════════════════════
   TYPOGRAPHY
   ══════════════════════════════════════════ */

:is(.elven .markdown-source-view, .markdown-source-view.elven) h1,
:is(.elven .markdown-source-view, .markdown-source-view.elven) h2,
:is(.elven .markdown-source-view, .markdown-source-view.elven) h3 {
    font-family: 'Great Vibes', cursive;
    color: var(--elven-ink);
    text-align: center;
    margin: 0.5em 0;
    text-shadow: 0 0 15px var(--elven-glow);
}

:is(.elven .markdown-source-view, .markdown-source-view.elven) h1 { font-size: 2.8em; font-weight: normal; }
:is(.elven .markdown-source-view, .markdown-source-view.elven) h2 { font-size: 2.2em; font-weight: normal; }
:is(.elven .markdown-source-view, .markdown-source-view.elven) h3 { font-size: 1.8em; font-weight: normal; }

:is(.elven .markdown-source-view, .markdown-source-view.elven) p {
    font-size: 1.15em;
    line-height: 1.8;
    text-align: justify;
    margin-bottom: 1em;
}

/* ── Links (soft blue glow) ── */
:is(.elven .markdown-source-view, .markdown-source-view.elven) a,
:is(.elven .markdown-source-view, .markdown-source-view.elven) .cm-hmd-internal-link {
    color: var(--elven-blue);
    text-decoration-color: rgba(96, 128, 192, 0.3);
    text-shadow: 0 0 6px rgba(96, 128, 192, 0.15);
}

:is(.elven .markdown-source-view, .markdown-source-view.elven) strong,
:is(.elven .markdown-source-view, .markdown-source-view.elven) .cm-strong {
    color: var(--elven-ink-bold);
    text-shadow: 0 0 8px var(--elven-glow);
}

:is(.elven .markdown-source-view, .markdown-source-view.elven) em,
:is(.elven .markdown-source-view, .markdown-source-view.elven) .cm-em {
    color: var(--elven-ink-light);
}

/* ── Horizontal rules as silver leaf dividers ── */
@keyframes elven-shimmer {
    0%, 100% { opacity: 0.5; }
    50% { opacity: 0.8; }
}

:is(.elven .markdown-source-view, .markdown-source-view.elven) hr {
    border: none;
    height: 24px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='24' viewBox='0 0 300 24'%3E%3Cpath d='M120,12 Q130,4 140,12 Q145,16 150,12 Q155,8 160,12 Q170,20 180,12' fill='none' stroke='%23c0c8d8' stroke-width='1'/%3E%3Cellipse cx='110' cy='12' rx='10' ry='5' fill='none' stroke='%23c0c8d8' stroke-width='0.5' transform='rotate(-30 110 12)'/%3E%3Cellipse cx='190' cy='12' rx='10' ry='5' fill='none' stroke='%23c0c8d8' stroke-width='0.5' transform='rotate(30 190 12)'/%3E%3Cellipse cx='95' cy='14' rx='8' ry='4' fill='none' stroke='%23c0c8d8' stroke-width='0.5' transform='rotate(-40 95 14)'/%3E%3Cellipse cx='205' cy='14' rx='8' ry='4' fill='none' stroke='%23c0c8d8' stroke-width='0.5' transform='rotate(40 205 14)'/%3E%3Ccircle cx='150' cy='12' r='2' fill='%23c0c8d8' opacity='0.5'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: center;
    background-size: 60% 100%;
    margin: 1em 0;
    animation: elven-shimmer 4s ease-in-out infinite;
}

/* ── Flowing script numerals on h2 ── */
:is(.elven .markdown-source-view, .markdown-source-view.elven) .HyperMD-header-2.cm-line {
    position: relative;
}

:is(.elven .markdown-source-view, .markdown-source-view.elven) .HyperMD-header-2.cm-line.jsc-h2::before {
    content: var(--jsc-roman);
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    z-index: -1;
    font-family: 'Great Vibes', cursive;
    font-size: 5rem;
    line-height: 1;
    color: rgba(96, 128, 192, 0.08);
    text-shadow: 0 0 20px rgba(180, 200, 240, 0.1);
    pointer-events: none;
}

/* ── Banner image fix ── */
:is(.elven .markdown-source-view.mod-cm6, .markdown-source-view.mod-cm6.elven) .banner-image:not(:empty) {
    z-index: 10;
    max-width: min(var(--file-line-width), calc(100% - 5em));
    margin: 25px auto;
    left: 0;
    right: 0;
    top: 22px;
    max-height: 500px;
    mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
    -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
    border-radius: 2px;
    box-shadow: 0 0 20px var(--elven-glow);
}
`);
