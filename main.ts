import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const streakReward = "Reward seven-day check-in streaks with a giftable seed badge";
const invitation = "once a friend joins and mints it";
const leafRule = "the pair's seedling adds one leaf per shared check-in day";
const bloomRule = "at seven leaves it blooms, giving each a seed badge to gift onward";
const sentence = `${streakReward}: ${invitation}, ${leafRule}; ${bloomRule}.`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), sentence, "utf8");
