# Kitchen Perfumery: An Inspired-by J'adore Recipe

[![make.fun · u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)
[![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e/aangerk/jadore-perfumery-20261222/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)
[![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e/aangerk/jadore-perfumery-20261222/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)

One short, original DIY perfume recipe inspired by J'adore's public
notes — not its proprietary formula. See the bounty:
https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e

## The entry (986 characters)

> Golden Pear at Dawn (30.0g; my blend inspired by J'adore's public notes, not its formula; plum+blackberry echo pear's ripeness)
> Top accords: pear 0.4g, melon 0.1g, magnolia 0.2g, peach 0.2g, mandarin 0.2g, bergamot (FCF) 0.1g.
> Heart accords: jasmine 0.6g, lily-of-the-valley 0.3g, tuberose 0.3g, freesia 0.1g, rose 0.4g, orchid 0.2g, plum 0.2g, violet 0.1g.
> Base accords: musk 0.5g, vanilla 0.3g, cedar 0.2g, blackberry 0.1g.
> Fragrance 1.2+2.2+1.1=4.5g + perfumer's alcohol 25.5g = 30.0g (15% EDP, ~360 sprays).
> Use skin-safe accords within supplier IFRA %; never neat. Tare dark 50ml spray bottle on 0.1g scale; pipette base, then heart, then top, swirling 10s/layer; reweigh 0.1g doses. Add alcohol slowly via funnel, cap, label/date, shake 30s; keep from flame/eyes/children.
> Macerate 14 days at 18-22°C in the dark, shaking daily week 1, then twice weekly; if citrus bites, rest 7 more days.
> Patch test: one spray on inner forearm; wait 24-48h; if red/itchy/sore, wash off and stop.

## Why this recipe

- **All eighteen public notes, in their layers:** pear, melon,
  magnolia, peach, mandarin and bergamot on top; jasmine,
  lily-of-the-valley, tuberose, freesia, rose, orchid, plum and
  violet in the heart; musk, vanilla, cedar and blackberry at the
  base — as skin-safe accords, with FCF (non-phototoxic) bergamot.
- **An original angle with numbers:** pear leads the top at 0.4g
  (the largest top note), jasmine 0.6g + rose 0.4g form the floral
  centre, and plum + blackberry echo the pear's ripeness. Layer
  shares of the 4.5g fragrance are top 27% / heart 49% / base 24%.
- **Exact, weighable grams:** every amount is a multiple of 0.1g,
  the layers sum 1.2+2.2+1.1=4.5g, and with 25.5g perfumer's
  alcohol the bottle is exactly 30.0g at 15% EDP strength
  (~360 sprays); 0.1g doses are reweighed to beat scale error.
- **Beginner-safe order:** base pipetted first, then heart, then
  top, 10s swirl per layer; supplier IFRA limits, never neat
  concentrate, flame/eyes/children warnings, 14-day maceration at
  18–22°C with a 7-day citrus fix, and a 24–48 hour patch test
  with a wash-off instruction.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry fits the 1–1000 character gate (986, or
987 with the trailing newline), that the gram arithmetic is exact
in integer tenths, and that all eighteen notes, the alcohol, the
base-to-top order, the maceration time and the patch test are
present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 986 characters (987 with the trailing newline), inside
  the 1–1000 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
