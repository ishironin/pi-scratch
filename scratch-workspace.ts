import { mkdirSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { homedir } from "node:os";
import { resolve, sep, join } from "node:path";

/**
 * Shared scratch workspace root.
 */
export function getScratchWorkspaceRoot(home = process.env.HOME ?? homedir()): string {
	return join(home, ".pi", "scratch");
}

export function isScratchWorkspaceCwd(cwd: string, root = getScratchWorkspaceRoot()): boolean {
	const normalizedRoot = resolve(root);
	const normalizedCwd = resolve(cwd);
	return normalizedCwd === normalizedRoot || normalizedCwd.startsWith(`${normalizedRoot}${sep}`);
}

export function createScratchWorkspace(options: {
	root?: string;
	timestamp?: Date;
	id?: string;
} = {}): string {
	const root = options.root ?? getScratchWorkspaceRoot();
	const timestamp = options.timestamp ?? new Date();
	const id = options.id ?? randomUUID().slice(0, 8);
	const dirname = `${sanitizePathSegment(timestamp.toISOString())}_${sanitizePathSegment(id)}`;
	const workspace = join(root, dirname);
	mkdirSync(workspace, { recursive: true });
	return workspace;
}

export function sanitizePathSegment(value: string): string {
	const sanitized = value.trim().replace(/[^A-Za-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "");
	return sanitized || "scratch";
}
