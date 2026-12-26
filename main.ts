// Revised v2: sharper texting voice, read-receipt grievance first.
import { mkdirSync, writeFileSync } from "node:fs";
const entry =
  "u left me on read at noon. it's 3pm, i'm bone dry, ur typing like a zombie and the kettle is RIGHT there. refill me or we both go down — ur mug";
if (entry.length > 160) throw new Error("over 160-char gate");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry, entry.length);
