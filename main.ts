import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Every time someone watches me work, I collapse into one disappointing answer.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
