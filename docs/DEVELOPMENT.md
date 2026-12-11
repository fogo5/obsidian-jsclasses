# Development notes

Technical notes behind the [README](../README.md).

## Layout

- `src/main.ts`: the plugin. Script loading, the Live Preview and Reading view hooks, the open/close lifecycle and refreshing.
- `src/api.ts`: the types scripts see. The build wraps it as `declare module "jsclasses"` into `dist/jsclasses.d.ts`, and `deploy` copies that into the vault's scripts folder.
- `src/settings.ts`: the settings tab.
- `examples/`: the scripts from the README, with a `tsconfig.json` that type-checks them against this repo's `node_modules`.
- `demo/`: the notes and pictures used for the README screenshots. Copy the folder into a vault (with the example scripts) to reproduce them.

## Loading scripts

`ScriptHost.loadAll` reads every `.ts`/`.js` file in `<configDir>/jsclasses/` into memory, so `require("./sibling")` can be synchronous. A script is only *evaluated* the first time a note asks for it (`host.get`): Sucrase strips types and converts `import`/`export` to CommonJS, then the code runs in `new Function("exports", "require", "module", …)` with a `//# sourceURL=jsclasses/<name>` so it shows up by name in DevTools. `require` resolves `obsidian`, `@codemirror/view`, `@codemirror/state`, `jsclasses` (types only, an empty object) and `./siblings`. Cycles get the partial `exports`, as in Node.

A script's `css` is injected as `<style id="jsclasses-<name>">` when it's first evaluated, and stays until the next reload or until the plugin unloads. A reload brings back every script that was loaded before it, so CSS used only by canvas nodes or embeds doesn't disappear until a tab re-renders.

Notes edited inside a canvas node run in an iframe, and popout windows are separate documents too. Obsidian copies the app's styles into an iframe only when it creates it, so the plugin adds script CSS to any other document it sees an editor or a rendered note in (`ensureStylesIn`), and removes it from all of them on reload.

Errors are caught per script and per hook (`host.call`), logged once per load, shown as a notice, and kept in `host.errors` for the settings tab. One broken script never stops the others.

Switched-off scripts (`settings.disabled`) are filtered out in `classesFor`, so no hook, class or CSS of theirs runs. `usageCounts` asks with `includeDisabled` so the settings tab still counts their notes.

## Live Preview

A `ViewPlugin` asks each script's `lineClass` for every line in CodeMirror's `visibleRanges` and applies the results two ways:

1. Line decorations, for ordinary lines.
2. Direct DOM tagging (`tagLineElements`) in CM's measure cycle, after every update. Obsidian replaces some lines with its own block widgets (dividers, embeds, …), and line decorations never reach those. For each direct child of `.cm-content`, `posAtDOM` finds its line, and the classes are added to the element. The classes a pass added are remembered in `data-jsclasses`, so they can be removed again when they change.

Rebuilds happen on document changes, viewport changes and a `refreshEffect` the plugin dispatches when scripts or properties change.

## Reading view

A Markdown post-processor calls each script's `render(el, ctx)` per rendered section. `getSectionInfo` gives the section's lines and the note's full text, so a script can still number things across the whole note. On refresh the plugin calls `previewMode.rerender(true)`, because Reading view otherwise only re-runs post-processors on sections that changed.

## Memo

`ctx.memo(key, fn)` caches per document version:

- Live Preview: keyed by CodeMirror's immutable `Text`, in a `WeakMap`, so every edit gets a fresh cache and old ones are garbage-collected.
- Reading view: keyed by the note's text string (a small LRU of 8).
- `onOpen`: keyed by the view.

`ctx.text()` and `ctx.lines()` are memoised the same way.

## Classes on views

Obsidian puts `cssclasses` on the `.markdown-preview-view` and `.markdown-source-view` of every place a note is shown, including canvas nodes, embeds and hover previews. `syncViewClasses` does the same for script names. In Reading view the post-processor waits (a few animation frames at most) for the section to be attached, then classes the `.markdown-preview-view` around it. In Live Preview the editor plugin classes the `.markdown-source-view` around the editor in its measure cycle. The names it added are kept in `data-jsclasses-view`, so they can be removed when a note's `jsclasses` change.

## Lifecycle

`syncOpenViews` runs on `layout-change` and `file-open` (debounced). For each Markdown view it builds a key from the file path, the script names and the host's load generation. When the key changes, the old cleanups run, the script names are added as classes on the view's container (the `cssclasses` equivalent), and each script's `onOpen` is called. Cleanups come from `onOpen`'s return value and from `ctx.register`.

## Refreshing

- When a note's properties change (`metadataCache` `changed`), that note's views refresh and the lifecycle syncs.
- When a file in the scripts folder changes, the vault's `raw` event (desktop) triggers a debounced `reload`. It re-reads every script, clears the memo and module caches, removes injected CSS, runs all cleanups and refreshes every view.
- When a save isn't picked up, for example after files sync onto a phone, the *Reload scripts* command or the reload button in settings does the same.

## Build

```
npm install
npm run typecheck     # the plugin and examples/
npm run build         # dist/
VAULT="/path/to/vault" npm run deploy
```

`deploy` copies `main.js` and `manifest.json` into `<vault>/.obsidian/plugins/jsclasses/` and `jsclasses.d.ts` into `<vault>/.obsidian/jsclasses/`. Without `VAULT` it reads the path from a `.vault` file in the repo folder (git-ignored).

## Known limitations

- Types are stripped, not checked, when scripts load. Check them in an editor, or with `tsc -p examples`.
- `lineClass` only runs for lines CodeMirror has drawn. Work that needs the whole note belongs in `ctx.memo`, as the examples do.
- A script's CSS stays on the page after the last note using it closes, until the next reload. Scope its rules with `.name` so they don't leak.
- Hover previews and embedded notes don't get the script's class on their view or an `onOpen` call, so most styling won't show there.
