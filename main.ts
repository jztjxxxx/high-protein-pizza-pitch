// Pitch the 1 kg High-Protein Pizza — make.fun entry.
// Writes one short pitch (597 characters, inside the 1-600 gate) to /output/entry.txt.
// The numbers are internally consistent: a 600 g dough (320 g strong bread flour
// + 180 g Greek yoghurt + water, oil, yeast, salt) plus 400 g of toppings
// (110 g tomato sauce, 140 g mozzarella, 140 g chicken breast, parmesan)
// makes a 1 kg pizza. Protein: flour ~38 g, yoghurt ~18 g, mozzarella ~39 g,
// chicken ~43 g, parmesan ~3 g — roughly 140 g per pizza, about 17 g a slice.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH = `One kilo of pizza. About 140 grams of protein. No powder, no compromise.

The dough does the heavy lifting: 320 g strong bread flour and 180 g Greek yoghurt, kneaded into a 600 g base, crisp outside, soft inside. On top: 110 g tomato sauce, 140 g mozzarella, 140 g chicken breast and parmesan — together they carry the whole kilo to roughly 140 g of protein, about 17 g per slice across eight slices.

It eats like pizza should: blistered crust, stretchy cheese, juicy chicken, bright tomato. 12 minutes in a 250°C home oven on a hot tray, rest two minutes, cut. One kilo, one tray, dinner sorted.`;

// Self-check the competition gate before writing: the entry must be UTF-8 text
// of 1 to 600 characters, not only white space. Fail loudly instead of
// shipping an entry the sealed scorer would refuse.
if (PITCH.length < 1 || PITCH.length > 600 || PITCH.trim().length === 0) {
  throw new Error(`pitch is ${PITCH.length} characters; gate needs 1-600`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`wrote /output/entry.txt (${PITCH.length} characters)`);
