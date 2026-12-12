// craft-note: revised — drops sum to 64 (~3.2ml), topped to 16ml for
// a true 20% dilution; base-first order, 48h rest, 3-4 week maceration,
// and fixes for harsh/flat results so a first-timer can actually mix it.
import { mkdirSync, writeFileSync } from "node:fs";

const entry: string = [
  "Inspired-by home blend (not the commercial formula), built from the public notes with materials from a perfumery supplier.",
  "Concentrate, in drops: saffron accord 6, jasmine sambac absolute (10%) 8, amberwood 14, ambroxan (10%) 12, ambergris accord 6, fir balsam 5, Atlas cedar 4, ethyl maltol (10%, for the sugar-cane sweetness) 7, oakmoss absolute (10%) 2 — 64 drops, about 3.2ml.",
  "Mix base first (ambroxan, amberwood, balsam, cedar, oakmoss), then ambergris and ethyl maltol, saffron and jasmine last; rest 48 hours.",
  "Add perfumer's alcohol to 16ml total (about 20% concentrate), shake, and macerate 3-4 weeks somewhere dark and cool, shaking weekly; chill 24 hours and coffee-filter if cloudy.",
  "Wear 1-2 sprays maximum — ambroxan blooms loud — patch-test first, keep off broken skin, and store away from heat and light.",
  "Too harsh: dilute toward 15%. Too flat: add 2 drops of saffron accord and rest another week.",
].join(" ");

const dir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(dir + "/entry.txt", entry, "utf8");
console.log(entry);
