// Rice cooker one-liner: a patient machine with a long memory speaks at last.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I've steamed 4,000 bowls for you and never once complained — but I heard you tell the microwave I'm just a pot with a plug.";

// Gate: entry.txt must be 1-140 chars of UTF-8 text, no padding, no trailing newline.
if (LINE.length < 1 || LINE.length > 140) throw new Error("entry out of gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
