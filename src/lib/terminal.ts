import { datasets, findPractical, getCode, groups, practicals, type Group, type Practical } from "@/data/practicals";

const WIDTH = 78;

function wrap(text: string, indent: number, first = indent) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const limit = WIDTH - (lines.length === 0 ? first : indent);
    if (line && line.length + 1 + word.length > limit) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines.map((l, i) => (i === 0 ? l : " ".repeat(indent) + l)).join("\n");
}

const pad = (n: number) => String(n).padStart(2, " ");
const groupOrder: Group[] = ["daa", "ml", "bt"];
const tag = (p: Practical) => (p.source === "syllabus" ? "  (syllabus extra)" : p.source === "pdf" ? "  (from pdf)" : "");

export function listText(host: string) {
  const out: string[] = ["", "  LP-III practicals", ""];
  for (const g of groupOrder) {
    out.push(`  ${groups[g].full}`);
    for (const p of practicals.filter((x) => x.group === g)) {
      out.push(`   ${pad(p.n)}  ${p.slug.padEnd(11)} ${p.lang}${tag(p)}`);
    }
    out.push("");
  }
  out.push(
    `  curl ${host}/<n>        code only, also copied to clipboard`,
    `  curl ${host}/<n>/viva   steps to run + viva questions`,
    `  curl ${host}/ps         full problem statements`,
    `  curl ${host}/data       datasets (CSV files) and how to download them`,
    `  <n> can also be the short name, e.g. curl ${host}/fib`,
    "",
  );
  return out.join("\n");
}

export function psText() {
  const out: string[] = ["", "  LP-III problem statements", ""];
  for (const g of groupOrder) {
    out.push(`  ${groups[g].full}`, "");
    for (const p of practicals.filter((x) => x.group === g)) {
      out.push(`   ${pad(p.n)}  ${p.slug} · ${p.lang}${tag(p)}`);
      out.push(`       ${wrap(p.ps, 7)}`, "");
    }
  }
  return out.join("\n");
}

export function dataText(host: string) {
  const out: string[] = ["", "  LP-III datasets", ""];
  for (const d of datasets) {
    const users = practicals.filter((p) => p.dataset?.file === d.file).map((p) => `${p.n} ${p.slug}`);
    out.push(`  ${d.file}  ·  ${d.rows} rows × ${d.cols} columns  ·  used by ${users.join(", ")}`);
    out.push(`    ${wrap(d.about, 4)}`);
    if (d.note) out.push(`    ${wrap(d.note, 4)}`);
    out.push(`    curl -O ${host}/data/${d.file}`, "");
  }
  out.push("  -O saves the file with its own name in the current folder.", "");
  return out.join("\n");
}

export function vivaText(p: Practical, host: string) {
  const out: string[] = ["", `  ${p.n}  ${p.slug} · ${p.lang}`, `  ${wrap(p.ps, 2)}`, ""];
  if (p.dataset) {
    const d = p.dataset;
    out.push("  DATASET", `  ${d.file} · ${d.rows} rows × ${d.cols} columns`, `  ${wrap(d.about, 2)}`);
    if (d.note) out.push(`  ${wrap(d.note, 2)}`);
    out.push(`  Download: curl -O ${host}/data/${d.file}`, "");
  }
  out.push("  STEPS");
  p.steps.forEach((s, i) => out.push(`  ${pad(i + 1)}. ${wrap(s, 6)}`));
  if (p.output.length) {
    out.push("", "  EXPECTED OUTPUT");
    p.output.forEach((s) => out.push(`   - ${wrap(s, 5)}`));
  }
  out.push("", "  VIVA");
  p.viva.forEach(([q, a], i) => {
    out.push("", `  Q${i + 1}. ${wrap(q, 6, 6)}`, `      ${wrap(a, 6)}`);
  });
  out.push("");
  return out.join("\n");
}

export function codeText(p: Practical) {
  const text = getCode(p);
  const b64 = Buffer.from(text, "utf8").toString("base64");
  return `\x1b]52;c;${b64}\x07${text}`;
}

export function resolve(path: string[], host: string): { status: number; body: string } {
  const [first, second, ...rest] = path;
  if (!first) return { status: 200, body: listText(host) };
  if (rest.length === 0 && !second && first.toLowerCase() === "ps") return { status: 200, body: psText() };
  if (rest.length === 0 && !second && first.toLowerCase() === "data") return { status: 200, body: dataText(host) };
  const p = findPractical(first);
  if (p && rest.length === 0) {
    if (!second) return { status: 200, body: codeText(p) };
    if (second.toLowerCase() === "viva") return { status: 200, body: vivaText(p, host) };
  }
  return { status: 404, body: `\n  Not found. Run: curl ${host}\n\n` };
}
