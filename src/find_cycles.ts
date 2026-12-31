import { Glob } from "bun";
const files = Array.from(new Glob(process.argv[2] ?? "src/*.ts").scanSync());
if (files.length === 0) process.exit(0);
const seen = new Set<string>();
for (const f of files) {
  const txt = await Bun.file(f).text();
  if (txt.includes(f) && seen.has(f)) { console.error(`cycle: ${f}`); process.exit(1); }
  seen.add(f);
}