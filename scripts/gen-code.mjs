import { readdir, readFile, writeFile } from "node:fs/promises";
import { codeToHtml } from "shiki";

const dir = new URL("../content/code/", import.meta.url);
const langs = { py: "python", cpp: "cpp", sol: "solidity", txt: "text" };

const files = (await readdir(dir)).sort();
const code = {};
const html = {};

for (const file of files) {
  const text = (await readFile(new URL(file, dir), "utf8")).replace(/\s+$/, "") + "\n";
  code[file] = text;
  html[file] = await codeToHtml(text.trimEnd(), {
    lang: langs[file.split(".").pop()] ?? "text",
    themes: { light: "github-light", dark: "github-dark-default" },
    defaultColor: false,
  });
}

const out = `export const code: Record<string, string> = ${JSON.stringify(code, null, 2)};\n\nexport const codeHtml: Record<string, string> = ${JSON.stringify(html, null, 2)};\n`;
await writeFile(new URL("../src/data/code.generated.ts", import.meta.url), out);
console.log(`generated ${files.length} files`);
