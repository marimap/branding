import { fileURLToPath } from "node:url";
import { join } from "node:path";

export const ROOT = fileURLToPath(new URL("../..", import.meta.url));
export const SRC = join(ROOT, "src");
export const DIST = join(ROOT, "dist");
export const DOCS = join(ROOT, "docs");
export const MONA = join(SRC, "fonts", "MonaSans-latin-wdth-wght.woff2");
export const MARTIAN = join(SRC, "fonts", "MartianMono-latin-wdth-wght.woff2");
export const FONT_FILES = [MONA, MARTIAN];
