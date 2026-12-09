import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const feature = "Add Seed Badges";
const seedlingRule = "users mint a seedling badge; each daily check-in grows a leaf";
const bloomRule = "at seven leaves it blooms and unlocks a two-leaf cutting for a newcomer to mint and grow the same way";
const growthEffect = "multiplying badge mints and daily check-ins";
const sentence = `${feature}: ${seedlingRule}; ${bloomRule}, ${growthEffect}.`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), sentence, "utf8");
