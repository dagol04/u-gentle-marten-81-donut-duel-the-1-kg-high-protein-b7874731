// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe for 1 kg of high-protein flour
// to /output/entry.txt. Node 22, stdlib only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Golden Cloud Donuts — 1 kg High-Protein Flour

Ingredients: 1 kg high-protein flour, 12 g instant yeast, 110 g sugar, 18 g salt, 3 eggs (150 g), 480 ml warm milk (35°C), 90 g soft butter, oil for frying.

1. Mix flour, yeast, sugar, salt. Add eggs and milk; mix to a shaggy dough. Rest 20 min so the strong flour hydrates.
2. Knead 8–10 minutes until smooth. Knead in butter, 5 minutes more, until it stretches thin without tearing.
3. Cover; proof 60–75 minutes at 26–28°C until doubled.
4. Roll 1 cm thick, cut rings, proof 30–40 minutes until puffy.
5. Fry at 170–175°C, 90 seconds per side, until deep golden. Drain on a rack.

Toppings: (1) Vanilla glaze: 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla — dip warm donuts. (2) Cinnamon sugar: toss hot donuts in 100 g sugar, 2 tsp cinnamon.

Tips: 1) Hold oil at 170–175°C — cooler oil soaks in, donuts turn greasy. 2) Poke test: a dent that springs back slowly means fully risen. 3) Cool on a rack, glaze warm, store airtight — soft for 2 days.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} characters)`);
