// Kitchen Perfumery: An Inspired-by J'adore Recipe — one short, original
// DIY perfume recipe for a small bottle. Writes the entry to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for
// local checks). Deterministic: no network, no randomness, no clock.
// Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Golden Pear at Dawn (30.0g; my blend inspired by J'adore's public notes, not its formula; plum+blackberry echo pear's ripeness)
Top accords: pear 0.4g, melon 0.1g, magnolia 0.2g, peach 0.2g, mandarin 0.2g, bergamot (FCF) 0.1g.
Heart accords: jasmine 0.6g, lily-of-the-valley 0.3g, tuberose 0.3g, freesia 0.1g, rose 0.4g, orchid 0.2g, plum 0.2g, violet 0.1g.
Base accords: musk 0.5g, vanilla 0.3g, cedar 0.2g, blackberry 0.1g.
Fragrance 1.2+2.2+1.1=4.5g + perfumer's alcohol 25.5g = 30.0g (15% EDP, ~360 sprays).
Use skin-safe accords within supplier IFRA %; never neat. Tare dark 50ml spray bottle on 0.1g scale; pipette base, then heart, then top, swirling 10s/layer; reweigh 0.1g doses. Add alcohol slowly via funnel, cap, label/date, shake 30s; keep from flame/eyes/children.
Macerate 14 days at 18-22°C in the dark, shaking daily week 1, then twice weekly; if citrus bites, rest 7 more days.
Patch test: one spray on inner forearm; wait 24-48h; if red/itchy/sore, wash off and stop.`;

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-1000 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 1000) throw new Error(`gate: ${chars} chars, need 1-999`);
  if (!text.trim()) throw new Error("gate: whitespace only");

  // Formula arithmetic in integer tenths of a gram, so no float drift:
  // top 1.2g + heart 2.2g + base 1.1g = 4.5g fragrance; + 25.5g alcohol
  // = 30.0g total, and 4.5 / 30.0 is exactly 15%. Layer shares of the
  // fragrance: top 27%, heart 49%, base 24% (rounded).
  const topTenths = 4 + 1 + 2 + 2 + 2 + 1;
  const heartTenths = 6 + 3 + 3 + 1 + 4 + 2 + 2 + 1;
  const baseTenths = 5 + 3 + 2 + 1;
  const fragranceTenths = topTenths + heartTenths + baseTenths;
  if (topTenths !== 12) throw new Error("top must total 1.2g");
  if (heartTenths !== 22) throw new Error("heart must total 2.2g");
  if (baseTenths !== 11) throw new Error("base must total 1.1g");
  if (fragranceTenths !== 45) throw new Error("fragrance must total 4.5g");
  if (fragranceTenths + 255 !== 300) throw new Error("bottle must total 30.0g");
  if (fragranceTenths * 100 !== 300 * 15) throw new Error("strength must be 15%");
  if (Math.round((heartTenths / fragranceTenths) * 100) !== 49) {
    throw new Error("heart share must round to 49%");
  }

  // All eighteen public notes, in their layer, with gram amounts; the
  // alcohol, base-to-top order, maceration and patch test are required too.
  const required = [
    "my blend inspired by J'adore's public notes, not its formula",
    "plum+blackberry echo pear's ripeness",
    "Top accords: pear 0.4g, melon 0.1g, magnolia 0.2g, peach 0.2g, mandarin 0.2g, bergamot (FCF) 0.1g.",
    "Heart accords: jasmine 0.6g, lily-of-the-valley 0.3g, tuberose 0.3g, freesia 0.1g, rose 0.4g, orchid 0.2g, plum 0.2g, violet 0.1g.",
    "Base accords: musk 0.5g, vanilla 0.3g, cedar 0.2g, blackberry 0.1g.",
    "Fragrance 1.2+2.2+1.1=4.5g + perfumer's alcohol 25.5g = 30.0g (15% EDP, ~360 sprays).",
    "pipette base, then heart, then top, swirling 10s/layer; reweigh 0.1g doses",
    "Macerate 14 days at 18-22°C",
    "Patch test: one spray on inner forearm; wait 24-48h",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
