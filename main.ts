// One Pan, One Perfect Omelette — make.fun bounty
// Writes one complete omelette recipe as plain text to /output/entry.txt:
// exact amounts for the eggs, the fillings and the extras, step by step
// cooking with times and heat, two variation ideas, and three tips for an
// omelette that stays fluffy and golden and never turns rubbery.
// Node 22, builtins only, no network, no clock, no randomness:
// the output is byte-identical on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `THE GOLDEN 3-EGG OMELETTE — brown butter, Gruyère & chives. Serves 1; 5 min prep, 3 min cook.

YOU NEED: 3 large eggs, 1 tbsp cold water, 1/4 tsp fine salt, pinch of white pepper, 1 tbsp unsalted butter, 30 g Gruyère, 1 tbsp chopped chives.

1. Beat eggs, water, salt and pepper with a fork for 20 seconds until just streaky — never foamy.
2. Melt butter in a 20 cm non-stick pan over medium heat for 1 minute, until foaming and nutty.
3. Pour in eggs. Stir slowly 20 seconds, then leave 30 seconds to set.
4. Scatter cheese and chives on one half, fold, slide onto a warm plate.

VARIATIONS: (1) Smoky mushroom & thyme — swap the cheese for 40 g sautéed mushrooms, smoked paprika and fresh thyme. (2) Tomato-basil — add 2 tbsp diced tomato (seeds out), torn basil and a little mozzarella.

TIPS: (1) Medium heat, never high — high heat turns eggs rubbery. (2) Take the pan off just before it looks done; it finishes on its own. (3) Cold water in the eggs and a warm plate keep it fluffy and golden.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000
// characters, not only white space. Refuse to write anything
// invalid instead of shipping a dead entry.
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`recipe fails the gate: ${RECIPE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
