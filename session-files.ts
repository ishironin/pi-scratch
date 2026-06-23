import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { randomUUID } from "node:crypto";
import { CURRENT_SESSION_VERSION, SessionManager } from "@earendil-works/pi-coding-agent";
import { createScratchWorkspace } from "./scratch-workspace.ts";

/**
 * Custom type marker for scratch sessions.
 */
export const SCRATCH_CUSTOM_TYPE = "scratch";

/**
 * Create a new scratch session file.
 */
export function createScratchSessionFile(): string {
	const timestampDate = new Date();
	const timestamp = timestampDate.toISOString();
	const sessionCwd = createScratchWorkspace({ timestamp: timestampDate });

	const manager = SessionManager.create(sessionCwd);
	const sessionFile = manager.getSessionFile();
	if (!sessionFile) throw new Error("Pi did not provide a session file path.");

	const header = {
		type: "session",
		version: CURRENT_SESSION_VERSION,
		id: manager.getSessionId(),
		timestamp,
		cwd: sessionCwd,
	};
	const lines = [
		JSON.stringify(header),
		JSON.stringify({
			type: "custom",
			id: randomUUID().slice(0, 8),
			parentId: null,
			timestamp,
			customType: SCRATCH_CUSTOM_TYPE,
			data: { createdBy: "scratch", createdAt: timestamp, cwd: sessionCwd },
		}),
	];

	mkdirSync(dirname(sessionFile), { recursive: true });
	writeFileSync(sessionFile, lines.join("\n") + "\n", { flag: "wx" });
	return sessionFile;
}
