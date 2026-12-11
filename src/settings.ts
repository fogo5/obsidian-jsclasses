/*
 * Settings tab: lists the scripts in the jsclasses folder (like Appearance →
 * CSS snippets), with a toggle and an "open" button for each, plus buttons to
 * reload the scripts and open the folder.
 */
import { App, Notice, Platform, PluginSettingTab, Setting } from "obsidian";
import type JsClassesPlugin from "./main";

export interface JsClassesSettings {
	/** Scripts switched off in this tab */
	disabled: string[];
}

export const DEFAULT_SETTINGS: JsClassesSettings = { disabled: [] };

/** First line of a script's leading comment, minus a "✦ name ✦ —" style prefix. */
export function describe(name: string, code: string): string {
	const comment = code.match(/^\s*\/\*([\s\S]*?)\*\//)?.[1] ?? code.match(/^\s*\/\/(.*)/)?.[1] ?? "";
	const first = comment
		.split("\n")
		.map((l) => l.replace(/^\s*\*?\s?/, "").trim())
		.find((l) => l.length > 0) ?? "";
	const escaped = name.replace(/[-]/g, "\\-");
	return first.replace(new RegExp(`^\\W*${escaped}\\W*?\\s+[—–-]\\s+`, "i"), "").trim();
}

export class JsClassesSettingTab extends PluginSettingTab {
	constructor(app: App, private plugin: JsClassesPlugin) {
		super(app, plugin);
	}

	display() {
		const { containerEl } = this;
		const plugin = this.plugin;
		const host = plugin.host;
		containerEl.empty();

		const header = new Setting(containerEl)
			.setName("Scripts")
			.setHeading()
			.setDesc(
				createFragment((f) => {
					f.appendText("Scripts in ");
					f.createEl("code", { text: host.dir });
					f.appendText(". A note uses one by naming it in its properties, e.g. ");
					f.createEl("code", { text: "jsclasses: starfall" });
					f.appendText(".");
				}),
			);
		header.addExtraButton((b) =>
			b
				.setIcon("refresh-cw")
				.setTooltip("Reload scripts")
				.onClick(async () => {
					await plugin.reload(true);
					this.display();
				}),
		);
		if (Platform.isDesktopApp) {
			header.addExtraButton((b) =>
				b
					.setIcon("folder-open")
					.setTooltip("Open scripts folder")
					.onClick(() => (this.app as any).openWithDefaultApp(host.dir)),
			);
		}

		const names = [...host.sources.keys()].sort((a, b) => a.localeCompare(b));
		if (!names.length) {
			containerEl.createEl("p", {
				cls: "setting-item-description",
				text: "No scripts yet. Put a .ts or .js file in the folder, then reload.",
			});
			return;
		}

		const usage = plugin.usageCounts();
		const scripts = names.filter((n) => !n.startsWith("_"));
		const helpers = names.filter((n) => n.startsWith("_"));

		for (const name of scripts) this.scriptRow(containerEl, name, usage.get(name) ?? 0, true);

		if (helpers.length) {
			new Setting(containerEl)
				.setName("Helpers")
				.setHeading()
				.setDesc("Shared code other scripts import. Notes don't use these directly, so they can't be switched off.");
			for (const name of helpers) this.scriptRow(containerEl, name, 0, false);
		}
	}

	private scriptRow(containerEl: HTMLElement, name: string, used: number, toggle: boolean) {
		const plugin = this.plugin;
		const src = plugin.host.sources.get(name)!;
		const file = src.path.split("/").pop()!;
		const error = plugin.host.errors.get(name);

		const row = new Setting(containerEl).setName(file).setDesc(
			createFragment((f) => {
				const text = describe(name, src.code);
				if (text) f.createDiv({ text });
				if (toggle) {
					f.createDiv({
						cls: "jsclasses-usage",
						text: used === 0 ? "Not used by any note" : `Used by ${used} note${used === 1 ? "" : "s"}`,
					});
				}
				if (error) f.createDiv({ cls: "mod-warning", text: error });
			}),
		);

		if (toggle) {
			row.addExtraButton((b) =>
				b
					.setIcon("copy")
					.setTooltip(`Copy class name "${name}"`)
					.onClick(async () => {
						await navigator.clipboard.writeText(name);
						new Notice(`Copied "${name}"`);
					}),
			);
		}
		if (Platform.isDesktopApp) {
			row.addExtraButton((b) =>
				b
					.setIcon("file-code")
					.setTooltip(`Open ${file}`)
					.onClick(() => (this.app as any).openWithDefaultApp(src.path)),
			);
		}
		if (toggle) {
			row.addToggle((t) =>
				t
					.setValue(!plugin.settings.disabled.includes(name))
					.setTooltip("Run this script in notes that use it")
					.onChange(async (on) => {
						const set = new Set(plugin.settings.disabled);
						if (on) set.delete(name);
						else set.add(name);
						plugin.settings.disabled = [...set].sort();
						await plugin.saveSettings();
						await plugin.reload();
						this.display();
					}),
			);
		}
	}
}
