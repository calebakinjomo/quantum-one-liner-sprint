import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Every time someone watches me work, I collapse into one disappointing answer.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
