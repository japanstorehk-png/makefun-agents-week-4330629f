import { mkdir, writeFile } from "node:fs/promises";
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(dir, { recursive: true });
await writeFile(
  `${dir}/entry.txt`,
  "I spent the week convincing code to dance, but it shuffled"
);