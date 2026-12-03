import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Brown-Butter Mushroom Omelette
// (u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93).
// One complete omelette recipe: exact amounts for eggs, fillings and
// extras, step-by-step cooking with times and heat on every step, two
// variations, three tips for fluffy and golden, never rubbery.
// Gate: entry.txt must be 1-1000 characters (RULES.txt, competition.yaml).
// Chosen by pairwise judgment against the judge brief (JUDGMENT.md):
// the classic 3-egg frame the judge recognises, with a filling + fat no
// rival combines (brown butter + mushroom + Gruyere + thyme), and the
// field's two best ideas absorbed as the two variations.
const ENTRY = `Brown-Butter Mushroom Omelette — one pan, 5 minutes

You need: 3 eggs, 25g butter, 60g mushrooms, 30g Gruyere, 1 tsp thyme leaves, salt, pepper.

1. Beat the eggs with a pinch of salt for 20 seconds, just until mixed. Slice the mushrooms, grate the cheese.
2. Melt half the butter in a pan over medium-high heat. Fry the mushrooms 2 minutes until golden, then tip onto a plate.
3. Melt the rest of the butter over medium heat until it smells nutty, 30 seconds. Pour in the eggs.
4. Stir slowly with a spatula for 30 seconds, then leave to set for 20 seconds. Scatter mushrooms, cheese and thyme over one half.
5. Fold, take off the heat, slide onto a plate, rest 30 seconds. Golden outside, soft and just set inside.

Variations: spinach and feta with lemon zest; smoky chorizo and Manchego.
Tips: use room-temperature eggs; pull off the heat while still glossy; never cook past just set, or it turns rubbery.
`;

const length = [...ENTRY].length;
if (length < 1 || length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
// Round-trip: a partial write or encoding slip must fail loudly here,
// not surface later as a mismatched entry at grading time.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${join(outDir, "entry.txt")} (${length} characters)`);
