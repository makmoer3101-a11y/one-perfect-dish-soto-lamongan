// One Perfect Dish: The Indonesian Recipe Bounty
// Writes exactly one recipe, Soto Ayam Lamongan, to /output/entry.txt.
// Node 22, no network, deterministic: the same text on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Soto Ayam Lamongan from East Java. The broth is yellow with turmeric, lemongrass and lime leaf. Koya, pounded prawn crackers and fried garlic, goes in last to thicken it.

Serves 4. Broth, 1 chicken (1.2kg), 2L water, 3cm ginger, 3cm galangal, 2 lemongrass, 4 lime leaves, 2 tsp salt, 1 tsp sugar. Spice paste, 8 shallots, 5 garlic cloves, 3cm turmeric, 3 candlenuts, 1 tsp coriander, 2 tbsp oil. Bowl, 100g soun, 2 boiled eggs, celery, fried shallots, 1 lime, sambal. Koya, 4 prawn crackers, 3 garlic cloves, fried and pounded.

1. Simmer chicken 30 min on medium heat and skim. Lift out when juices run clear and shred.
2. Blend the spice paste and fry it in oil 5 min on medium heat until the oil separates.
3. Stir the paste and aromatics into the broth, simmer 15 min, then season.
4. Soak soun 5 min in hot water, then drain. Fry crackers and garlic golden and pound to powder.
5. Bowl up soun, chicken, egg and celery. Ladle in hot broth, top with koya, fried shallots, lime and sambal.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
