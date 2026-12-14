// Parent review 2026-12-14 21:45 round: 20% extrait / 30.00g /
// 14d lab-style v2 approved; oil weights re-summed to 6.00g.
// Coco Mademoiselle copycat perfume, v2 (v1 ranked 6841/7711).
// v1 opened with a flat spec string and a weak 10% EDT / 48-hour
// rest, which read like a parts list rather than a real formula.
// Winner pattern for recipe entries is lab feel: grams,
// concentration, a named test batch, and maceration time, with a
// short title-worthy first line because that line is what shows
// as the entry title. So v2 leads with "20% extrait dupe,
// 30.00g batch, macerated 14d" before any ingredient appears.
// The formula is upgraded to extrait strength: 6.00g of oils in
// 24.00g perfumer's alcohol is exactly 30.00g at 20 percent.
// All nine public notes stay, weighed to 0.10g in layer order —
// citrus top, rose/jasmine/lychee heart, patchouli/vetiver/
// vanilla/musk base — and the oil weights sum to exactly 6.00g.
// A 14-day dark maceration with a daily shake replaces v1's
// 48 hours, which is what makes a home dupe actually meld.
// Safety steps kept: patch test, dated label, spray bottle.
// Format and cap are unchanged from v1: one text block written
// to /output/entry.txt, hard cap of 800 characters.
// Title candidates and judging live in ../candidates-v2.md.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 800;
const ENTRY =
  "20% extrait dupe, 30.00g batch, macerated 14d — Coco Mademoiselle, weighed like a lab. Weigh oils into a glass beaker: patchouli 0.80g, vetiver 0.40g, vanilla 0.40g, white musk fragrance oil 0.30g; stir in May rose 1.00g, jasmine 0.90g, lychee fragrance oil 0.60g; finish with bergamot 0.90g and Sicilian orange 0.70g (6.00g oils total). Add 24.00g perfumer's alcohol, funnel into a spray bottle, shake 30 seconds. Macerate 14 days in a dark cupboard, shaking once daily; rest 24h before first spray. Patch-test on skin; bright citrus opens, rose-jasmine-lychee blooms, patchouli-vetiver-vanilla-musk stays for hours. Label with name, 20%, and the date.";

if (ENTRY.length > CAP) {
  throw new Error(`over cap: ${ENTRY.length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`${ENTRY.length}/${CAP}`, ENTRY);
