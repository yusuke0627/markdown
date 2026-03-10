import { copyFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const projectRoot = process.cwd();
const distDir = path.join(projectRoot, "dist");

mkdirSync(distDir, { recursive: true });
copyFileSync(path.join(projectRoot, "src", "index.html"), path.join(distDir, "index.html"));
copyFileSync(path.join(projectRoot, "src", "styles.css"), path.join(distDir, "styles.css"));

