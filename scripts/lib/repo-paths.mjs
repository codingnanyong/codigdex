import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** Resolve source and output paths from this checkout, independent of cwd. */
export const repoRoot = resolve(fileURLToPath(new URL("../../", import.meta.url)));
export const fromRepo = (...segments) => resolve(repoRoot, ...segments);
