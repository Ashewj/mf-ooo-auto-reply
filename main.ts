import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Out of office until Monday. If it's urgent, reply 'URGENT' so I can ignore it first.";

if (entry.length === 0 || entry.length > 200) {
  throw new Error("Entry text must be between 1 and 200 characters.");
}

const outputPath =
  process.platform === "win32" ? "C:\\output\\entry.txt" : "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
