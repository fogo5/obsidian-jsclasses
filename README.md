# JS Classes for Obsidian

JS Classes does for scripts what `cssclasses` does for CSS. You name a TypeScript or JavaScript file in a note's properties, and that script runs for the note. It can add classes to lines in Live Preview, change blocks in Reading view, run code when the note opens, and bring its own CSS.

```yaml
---
jsclasses: [parchment, watercolor]
---
```

![A travel journal in the parchment theme, with watercolour images and numbered headings](docs/hero.png)

## Why

A CSS snippet can only style what Obsidian has drawn, and in a long note Obsidian only draws the part near the screen. That breaks anything that depends on the whole note. CSS counters start again at 1 when you scroll down, a rule like "every third divider" picks different dividers as lines load and unload, and there's no way to react when an image appears.

A script can read the note's text, so its numbering stays correct however far you scroll, and it can watch the page for new content. You still get one file per style, switched on per note in the same way as a CSS class.

## Features

A note lists the scripts it wants in its `jsclasses` property, as one name or a list, and the plugin loads them from `.obsidian/jsclasses/`. Notes can only name scripts that are already in that folder, so a pasted or clipped note can't bring code into your vault.

Scripts can hook into both views. In Live Preview they can add classes to editor lines, including the lines Obsidian replaces with its own widgets, such as dividers and embeds. In Reading view they get each rendered block.

A script can include its own CSS, which is added to the page while the script is in use. Notes that use a script also get its name as a class in the same places `cssclasses` puts one, so the CSS can scope its rules with `.name`. That includes the note's own tab and also notes shown inside a canvas, embedded in another note or opened in a hover preview, so existing CSS such as `.canvas-node:has(.parchment)` keeps working when you move a note from `cssclasses` to `jsclasses`.

Scripts can be written in TypeScript without a build step, because the plugin converts them when it loads them. It also keeps a type file in the scripts folder, which gives you autocomplete and type checking in VS Code.

On desktop, saving a script reloads it straight away. On a phone, run *JS Classes: Reload scripts* after a sync.

Scripts can import each other (for example `./_note-theme`), as well as `obsidian`, `@codemirror/view` and `@codemirror/state`. If you have Dataview or JS Engine installed, a script can use them through `ctx.plugins.dataview` and `ctx.plugins.jsEngine`, or reach any other plugin with `ctx.plugins.get(id)`. These are `undefined` when the plugin isn't there, and none of them is required.

The plugin's settings tab lists your scripts, much like *Appearance → CSS snippets* lists snippets.

## Examples

The scripts shown here are in the [`examples/`](examples) folder. Copy any of them into `.obsidian/jsclasses/` to use them.

### `starfall`: celestial dividers and a meteor shower

![Six different dividers in one note, under a meteor-rain header](docs/starfall.png)

Each `---` in the note is drawn as line art, and the dividers cycle through six designs: a constellation, shooting stars, a crescent moon, a ringed planet, a falling star and a sun. The script counts dividers from the note's text, so the cycle doesn't start over in long notes. A divider spans the width of the text at a fixed height. Its end pieces and centre ornament keep their size and only the lines between them stretch. At the top of the note, meteors fall and burn up before they reach the text. The screenshot shows [`demo/Starfall demo.md`](demo/Starfall%20demo.md).

### Note themes: parchment, grimoire, decree, stone tablet, elven, field journal, cartographer

![Six of the themes](docs/themes.png)

These give a whole note a look suited to fantasy writing. Each one puts a numeral beside its `##` headings, Roman in most themes, `§1` in the cartographer and `p. 1` in the field journal. The numbers come from the whole note and start again at I after every `#` heading. A theme is its CSS passed to `noteTheme()` from [`_note-theme.ts`](examples/_note-theme.ts), which handles the numbering for all of them. The grid shows [`demo/Theme demo.md`](demo/Theme%20demo.md) in six of the themes.

### `watercolor`: images as watercolour washes

This gives images ragged, feathered edges with mottled patches, a darker rim where the pigment would pool, and a little paper grain. With a light theme the image is blended into the page, so its white areas take on the colour of the paper. Each image gets its own edge, based on its file name. Images are handled as they appear, which covers scrolling, masonry grids and embeds. It's meant to be combined with a theme, as in `jsclasses: [parchment, watercolor]`. The screenshot at the top is [`demo/Parchment demo.md`](demo/Parchment%20demo.md), and the pictures in `demo/` were drawn for these demos.

## Writing a script

```ts
// .obsidian/jsclasses/example.ts
import type { JsClass } from "jsclasses";

export default {
  // Added to the page while the script is in use. Scope rules with `.example`.
  css: `.example .is-first-h2::before { content: "❦ "; }`,

  // Live Preview: classes for a line (called for visible lines, so keep it cheap)
  lineClass(line, ctx) {
    const first = ctx.memo("first-h2", () => ctx.lines().findIndex((l) => l.startsWith("## ")));
    return line.number === first ? "is-first-h2" : null;
  },

  // Reading view: called for each rendered block
  render(el, ctx) {
    if (ctx.section?.lineStart === 0) el.addClass("opening");
  },

  // The note was opened; return a cleanup for when it closes or the script reloads
  onOpen(ctx) {
    const observer = new MutationObserver(() => { /* … */ });
    observer.observe(ctx.containerEl, { childList: true, subtree: true });
    return () => observer.disconnect();
  },
} satisfies JsClass;
```

Every hook receives a context object with these fields:

| | |
| --- | --- |
| `app`, `obsidian` | the app and the `obsidian` module |
| `file`, `frontmatter` | the note and its properties |
| `text()`, `lines()` | the note's full text, including the parts that aren't on screen |
| `memo(key, fn)` | cache a value until the note's text changes |
| `plugins` | `dataview`, `jsEngine`, `get(id)` |
| `view` | the CodeMirror `EditorView` (in `lineClass`) or the `MarkdownView` (in `onOpen`) |
| `section`, `sourcePath` | in `render`: the lines the block came from, and the note's path |
| `containerEl`, `register(fn)` | in `onOpen`: the note's content element, and a way to add more cleanups |

All the hooks are optional. A script that only has `css` behaves like a CSS snippet you switch on per note.

### Conventions

The file name is the class name, so it can only use letters, digits, `-` and `_`. If there's both a `.ts` and a `.js` file with the same name, the `.ts` one is used.

Files whose names start with `_` are helpers that other scripts import. The settings tab lists them separately and doesn't give them a toggle.

When a script loads, its types are removed but not checked. To check them, open the scripts folder in VS Code. The plugin keeps `jsclasses.d.ts` up to date there, and [`examples/tsconfig.json`](examples/tsconfig.json) shows a setup that works with it.

## Settings

The settings tab lists every script in the folder with a short description, taken from the first line of the script's header comment, and the number of notes that use it. Each script has a toggle that switches it off everywhere without changing your notes, a button that copies its class name for pasting into `jsclasses`, and on desktop a button that opens the file in your default editor.

At the top of the tab there's a button to reload all scripts and, on desktop, one that opens the scripts folder. If a script fails to load, the error appears under it in the list, as well as in a notice when it happens.

## Install

The simplest way is [BRAT](https://github.com/TfTHacker/obsidian42-brat): add `fogo5/obsidian-jsclasses` as a beta plugin, and BRAT will keep it updated. Then put your scripts in `<vault>/.obsidian/jsclasses/`.

To install by hand, download `main.js` and `manifest.json` from the latest release, or build them yourself:

```sh
npm install
npm run build        # dist/main.js, dist/manifest.json, dist/jsclasses.d.ts
```

Copy the two files into `<vault>/.obsidian/plugins/jsclasses/`, then enable *JS Classes* under *Settings → Community plugins*.

The build can also install the plugin for you. `VAULT="/path/to/vault" npm run deploy` builds it and copies the plugin and `jsclasses.d.ts` into that vault. If you don't want to type the path each time, put it in a `.vault` file in the repo folder, which git ignores.

Development notes and the architecture are in [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).

---

Large language models were used to help write this project, including the code and this documentation.
