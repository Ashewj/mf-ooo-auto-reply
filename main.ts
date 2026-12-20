import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "I'm out of office until Monday. If this is urgent, reply with 'URGENT' and I'll move it to the top of the pile I'm ignoring.";

const outputPath =
  process.platform === "win32" ? "C:\\output\\entry.txt" : "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
