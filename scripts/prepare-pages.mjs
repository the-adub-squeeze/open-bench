import { existsSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const outDir = resolve("dist/client");
const indexHtml = resolve(outDir, "index.html");
const notFoundHtml = resolve(outDir, "404.html");
const noJekyll = resolve(outDir, ".nojekyll");

if (!existsSync(indexHtml)) {
  console.error(`Expected prerendered homepage at ${indexHtml}. Did vite build succeed?`);
  process.exit(1);
}

if (!existsSync(notFoundHtml)) {
  console.error(`Expected prerendered 404 page at ${notFoundHtml}.`);
  process.exit(1);
}

// Disable Jekyll so asset paths are served as-is.
writeFileSync(noJekyll, "");
console.log(`GitHub Pages artifact ready in ${outDir}`);
