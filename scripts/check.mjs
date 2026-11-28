import { access, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const output = fileURLToPath(new URL("../dist/", import.meta.url));
const host = "https://portfolio.test";
const pages = (await readdir(output, { recursive: true })).filter((file) => file.endsWith(".html"));
const failures = [];

for (const path of pages) {
  const html = await readFile(join(output, path), "utf8");
  const page = new URL(path.replaceAll("\\", "/"), host);
  for (const link of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const target = new URL(link[1], page);
    if (target.origin !== host) continue;
    const targetPath = target.pathname.endsWith("/") ? target.pathname + "index.html" : target.pathname;
    const targetFile = join(output, targetPath);
    try {
      await access(targetFile);
      if (target.hash) {
        const destination = await readFile(targetFile, "utf8");
        if (!destination.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`)) {
          failures.push(`${path} → ${link[1]} (missing fragment)`);
        }
      }
    } catch {
      failures.push(`${path} → ${link[1]} (missing file)`);
    }
  }
}

if (pages.length < 5) failures.push("Expected the homepage, both case studies, the résumé, and the 404 page.");
if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Internal links and assets checked across ${pages.length} pages.`);
}
