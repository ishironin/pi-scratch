import type { ExtensionAPI, ExtensionCommandContext } from "@earendil-works/pi-coding-agent";
import { createScratchSessionFile } from "./session-files.ts";

export default function registerScratch(pi: ExtensionAPI) {
	pi.registerCommand("scratch", {
		description: "Create a new scratch chat session",
		handler: async (_args, ctx) => {
			await handleScratchCommand(ctx);
		},
	});
}

async function handleScratchCommand(ctx: ExtensionCommandContext): Promise<void> {
	if (!(await ensureComposerSafe(ctx))) return;

	const sessionFile = createScratchSessionFile();
	await ctx.switchSession(sessionFile, {
		withSession: async (nextCtx) => {
			nextCtx.ui.notify("Scratch: новый scratch-чат создан", "info");
		},
	});
}

async function ensureComposerSafe(ctx: ExtensionCommandContext): Promise<boolean> {
	const text = ctx.ui.getEditorText();
	if (!text.trim()) return true;
	return ctx.ui.confirm("Scratch", "В composer уже есть текст. Отменить ввод и создать scratch-чат?");
}
