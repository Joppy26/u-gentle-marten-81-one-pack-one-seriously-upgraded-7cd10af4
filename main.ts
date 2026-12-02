import { mkdirSync, writeFileSync } from "node:fs";

const entry = `1 pack instant noodles (any flavour).

Broth: 400 ml water, 1 tbsp peanut butter, 1 tsp soy sauce, 1/2 tsp chilli flakes.
Protein: 100 g chicken breast, sliced.
Vegetables: 50 g mushrooms, sliced; 1 spring onion, chopped.
Egg: 1 large egg.
Toppings: 1 tsp chilli crisp, 1 tsp sesame seeds, 1/2 lime, juiced.

1. Boil 400 ml water on high; stir in sachet, peanut butter, soy sauce, chilli flakes, 30 seconds.
2. Add chicken; medium heat, simmer 4 minutes.
3. Add noodles and mushrooms; medium-high, 3 minutes, no longer.
4. Crack in the egg, cover, low heat 2 minutes, white set, yolk jammy.
5. Off heat, stir in 1 tsp sesame oil and lime juice; top with chilli crisp, sesame seeds, spring onion.

Variations: miso, swap peanut butter for 1 tbsp miso paste; veggie, swap chicken for 100 g cubed tofu, 50 g more mushrooms.

Tips: stop noodles at 3 minutes, they cook on in broth; add lime and sesame oil off the heat to keep flavours bright; eat at once so noodles stay springy, not soggy.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
