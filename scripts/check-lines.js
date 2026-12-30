import { readdir, readFile } from "node:fs/promises";
import { extname, join, relative } from "node:path";

const limit = 150;
const extensions = new Set([".js", ".jsx", ".mjs", ".cjs", ".css", ".html"]);
const excluded = new Set([".git", "node_modules", "dist", "public"]);
const violations = [];

async function checkDirectory(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (excluded.has(entry.name)) continue;
    const file = join(directory, entry.name);
    if (entry.isDirectory()) {
      await checkDirectory(file);
    } else if (entry.isFile() && extensions.has(extname(entry.name))) {
      const content = await readFile(file, "utf8");
      const lines =
        content === "" ? 0 : content.replace(/\n$/, "").split("\n").length;
      if (lines > limit)
        violations.push(`${relative(".", file)}: ${lines} linhas`);
    }
  }
}

await checkDirectory(".");
if (violations.length) {
  console.error(
    `Arquivos acima do limite de ${limit} linhas:\n${violations.join("\n")}`,
  );
  process.exitCode = 1;
} else {
  console.log(`Todos os arquivos de código têm no máximo ${limit} linhas.`);
}
