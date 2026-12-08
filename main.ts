import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const mechanic = "Add Streak Pairs to profiles: a badge holder invites a newcomer; if both check in on the same three days in a row, each mints a matching badge";
const growthLoop = "so holders recruit newcomers to earn one, and neither wants to be the one who misses a day";
const sentence = `${mechanic}, ${growthLoop}.`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), sentence, "utf8");
