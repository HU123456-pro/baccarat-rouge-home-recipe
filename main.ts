// Baccarat Rouge 540: Write the Home Recipe — make.fun entry.
// Writes this entry's text to /output/entry.txt.
// Craft note:
// Built only from the published note pyramid, weighed in grams with a stated
// dilution and maceration time, and honest that it is an inspired-by blend,
// not the formula.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "Amber-Saffron Skin Scent (original inspired-by blend from Baccarat Rouge 540's public notes, ~30ml)\nMaterials (DIY fragrance supplier): ambroxan 1.2g, ethyl maltol 0.9g, hedione 1.5g, saffron accord 0.3g, jasmine accord 0.4g, cedarwood oil 0.5g, fir balsam 0.3g, oakmoss accord 0.2g, ambergris accord 0.4g, perfumer's alcohol 24ml.\n1. In a glass bottle, dissolve the ethyl maltol and ambroxan in the alcohol, warming the bottle in your hands until clear.\n2. Add hedione, then the saffron and jasmine accords; swirl. Add cedar, fir balsam, oakmoss and ambergris accord last.\n3. Cap, shake, and macerate 3–4 weeks in a dark cupboard, shaking every few days. Rest 48 hours in the fridge; filter if cloudy.\nThat is roughly 20% concentrate, extrait strength: patch-test first, wear 1–2 sprays maximum, store cool and dark. The sugared amber deepens as it ages.";

// The sealed gate accepts only UTF-8 text of 1 to 1000 characters, not only
// white space — fail loudly here rather than write an entry it would refuse.
if (TEXT.length < 1 || TEXT.length > 1000) {
  throw new Error(`entry is ${TEXT.length} characters, outside 1-1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
