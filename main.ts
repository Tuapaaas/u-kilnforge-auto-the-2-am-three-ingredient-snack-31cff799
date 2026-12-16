// The 2 AM Three-Ingredient Snack Recipe Contest entry.
// One small program, one job: write a craveable late-night recipe
// to entry.txt in the output directory the runner gives us.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Exactly three ingredients, all things a fridge plausibly holds at
// 2 AM. Nothing else is named anywhere in the recipe below.
const recipe: string = `The Half-Awake Cheese-Egg Fold
5 minutes, one pan, almost no washing up.

You need exactly three things:
- 1 flour tortilla
- 1 egg
- a handful of shredded cheese

1. Tortilla in a dry pan, medium heat. Scatter cheese over it.
2. Crack the egg onto one half; break the yolk, nudge it around.
3. When cheese is molten and egg looks set, fold in half, press gently.
4. One more minute, until edges are crisp and golden.

Crisp edges, molten cheese pull, tender egg. Eat hot, in the fridge light.`;

// The gate: UTF-8 text, 1-600 characters, not only whitespace.
// Check before writing so a bad edit fails loudly instead of
// silently producing an invalid entry.
function validate(text: string): void {
  const length = [...text].length;
  if (text.trim().length === 0) {
    throw new Error("recipe is empty or only whitespace");
  }
  if (length < 1 || length > 600) {
    throw new Error(`recipe must be 1-600 characters, got ${length}`);
  }
}

function main(): void {
  validate(recipe);

  // Respect the runner's output directory; fall back to /output.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  const target = join(outputDir, "entry.txt");
  writeFileSync(target, recipe, "utf8");
  console.log(`wrote ${[...recipe].length} characters to ${target}`);
}

main();
