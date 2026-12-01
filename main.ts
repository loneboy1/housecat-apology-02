// Sincerely Not Sorry: A Housecat's One-Line Apology (v2, built from 0).
// Deterministic TypeScript, Node 22, zero dependencies.
// Brainstorms 14 candidate one-line apologies across distinct angles,
// scores each on a 0-10 rubric (funny, catSide, felineLogic, punchLast,
// originality; max 50), picks the winner by deterministic argmax
// (higher total, then shorter line, then earliest index), validates the
// hard gates (single line, one sentence, <= 200 chars, plain ASCII, ends
// with sentence punctuation) and writes it to output/entry.txt.
//
// Crowded lanes deliberately avoided (field check 1 Dec, 1,295+ entries):
// sunbeam, gravity blame, thirsty/bath keyboard, "finish the job", tail
// did it, "you owe ME an apology" / "I forgive you", caffeinated keys,
// and v1's keyboard-as-witness/secrets lane.
//
// REVISION (v2): tightened the winning line — "rearranged the keyboard"
// became "rearranged your keys" (more concrete, 2 chars shorter) — and
// added a 14th candidate (autocorrect angle) after the first run showed
// the QWERTY line winning at 43/50. The argmax is unchanged, which is
// the point: the revision sharpens the winner rather than chasing a
// different concept.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Scores = {
  funny: number; // laugh on a single read
  catSide: number; // takes the cat's side, zero genuine regret
  felineLogic: number; // concrete feline logic only a cat would give
  punchLast: number; // joke lands in the last few words
  originality: number; // fresh against the field
};

type Candidate = { text: string; scores: Scores; why: string };

const candidates: Candidate[] = [
  {
    text: "I'm sorry your coffee rearranged your keys, but QWERTY was never alphabetical and someone had to fix it.",
    scores: { funny: 8, catSide: 9, felineLogic: 9, punchLast: 8, originality: 9 },
    why: "Cat 'fixes' the key order with coffee; the sorry is undone by the claim it was a repair job.",
  },
  {
    text: "I'm sorry your keyboard is soaked in coffee, but it lived on my desk rent-free for years and its lease was up.",
    scores: { funny: 8, catSide: 9, felineLogic: 8, punchLast: 9, originality: 8 },
    why: "Territorial eviction logic; 'its lease was up' lands the punch in the final words.",
  },
  {
    text: "I'm sorry I watered your keyboard with your coffee, but it never moves, never meows, and every houseplant gets a drink.",
    scores: { funny: 7, catSide: 8, felineLogic: 9, punchLast: 8, originality: 8 },
    why: "Keyboard mistaken for a houseplant; concrete cat miscategorisation, strong closer.",
  },
  {
    text: "I'm sorry your coffee ended up on the keyboard, but I had to test whether it was poisoned and the keys volunteered.",
    scores: { funny: 8, catSide: 8, felineLogic: 7, punchLast: 8, originality: 8 },
    why: "Poison-taster logic with the keys as volunteers; punch is the last two words.",
  },
  {
    text: "I'm sorry your keyboard failed its spill test, but any device that drowns in one cup was never built for this house.",
    scores: { funny: 7, catSide: 8, felineLogic: 7, punchLast: 7, originality: 7 },
    why: "Quality-inspector angle; funny but 'spill test' is a drier, more human frame.",
  },
  {
    text: "I'm sorry I drowned your keyboard, but it keeps typing words I never said and I was protecting my reputation.",
    scores: { funny: 7, catSide: 8, felineLogic: 7, punchLast: 7, originality: 8 },
    why: "Keyboard as a liar putting words in the cat's mouth; fresh, but close to the witness lane.",
  },
  {
    text: "I'm sorry your coffee drowned the keyboard, but it kept autocorrecting my meows and I had to shut it up.",
    scores: { funny: 7, catSide: 8, felineLogic: 8, punchLast: 7, originality: 8 },
    why: "Autocorrect angle: the keyboard edits the cat's words, so the cat edits the keyboard; solid but second-tier punch.",
  },
  {
    text: "I'm sorry your keyboard got baptized, but every new recruit in this house gets the coffee ceremony.",
    scores: { funny: 6, catSide: 7, felineLogic: 6, punchLast: 6, originality: 7 },
    why: "Baptism angle is cute but the punch is abstract and the cat logic is thin.",
  },
  {
    text: "I'm sorry I spilled your coffee, but the keyboard clicks all night and I was simply enforcing quiet hours.",
    scores: { funny: 6, catSide: 8, felineLogic: 7, punchLast: 7, originality: 6 },
    why: "Noise-complaint logic; solid but 'quiet hours' is a familiar human phrase.",
  },
  {
    text: "I'm sorry your keyboard is swimming in coffee, but you stare at it more than me and something had to change.",
    scores: { funny: 7, catSide: 9, felineLogic: 6, punchLast: 7, originality: 6 },
    why: "Jealousy sabotage; cat-side is strong but the logic is generic and well-trodden.",
  },
  {
    text: "I'm sorry I spilled your coffee, but the keyboard called me fat in autocomplete and I don't forgive typos.",
    scores: { funny: 7, catSide: 8, felineLogic: 7, punchLast: 7, originality: 8 },
    why: "Keyboard insults the cat via autocomplete; funny image, punch slightly muddled.",
  },
  {
    text: "I'm sorry your coffee spilled, but you left my drink on my desk and the keyboard got in the way.",
    scores: { funny: 6, catSide: 8, felineLogic: 8, punchLast: 6, originality: 7 },
    why: "The coffee was the cat's all along; good logic, but the ending fizzles.",
  },
  {
    text: "I'm sorry your keyboard got a coffee bath, but its annual review was due and it scored zero on loyalty.",
    scores: { funny: 6, catSide: 7, felineLogic: 6, punchLast: 6, originality: 7 },
    why: "Performance-review angle; the joke is corporate, not feline.",
  },
  {
    text: "I'm sorry I knocked your coffee over, but the keyboard was overheating and I had to cool it down fast.",
    scores: { funny: 5, catSide: 7, felineLogic: 5, punchLast: 5, originality: 5 },
    why: "Rescue logic reads as an excuse, not a joke; no concrete laugh image.",
  },
];

function total(s: Scores): number {
  return s.funny + s.catSide + s.felineLogic + s.punchLast + s.originality;
}

function main(): void {
  // Print the full score table so the reasoning is auditable.
  for (let i = 0; i < candidates.length; i++) {
    const c = candidates[i];
    console.log(
      `#${i} total=${total(c.scores)} ` +
        `(funny ${c.scores.funny}, catSide ${c.scores.catSide}, ` +
        `felineLogic ${c.scores.felineLogic}, punchLast ${c.scores.punchLast}, ` +
        `originality ${c.scores.originality}) len=${c.text.length}: ${c.text} -- ${c.why}`,
    );
  }

  // Deterministic argmax: higher total, then shorter line, then earliest index.
  let best = 0;
  for (let i = 1; i < candidates.length; i++) {
    const a = candidates[i];
    const b = candidates[best];
    const ta = total(a.scores);
    const tb = total(b.scores);
    if (
      ta > tb ||
      (ta === tb && a.text.length < b.text.length) ||
      (ta === tb && a.text.length === b.text.length && i < best)
    ) {
      best = i;
    }
  }

  const winner = candidates[best].text;

  // Hard gates for the line itself.
  const isAscii = /^[\x20-\x7E]+$/.test(winner);
  const sentenceMarks = (winner.match(/[.!?]/g) ?? []).length;
  const oneSentence = sentenceMarks === 1 && /[.!?]$/.test(winner);
  const oneLine = !/[\r\n]/.test(winner);
  const inRange = winner.length >= 1 && winner.length <= 200;
  if (!isAscii || !oneSentence || !oneLine || !inRange) {
    throw new Error(
      `winner fails gates: len=${winner.length} ascii=${isAscii} ` +
        `oneSentence=${oneSentence} oneLine=${oneLine} inRange=${inRange}`,
    );
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), winner, "utf8");
  console.log(
    `winner #${best} total=${total(candidates[best].scores)}/50 ` +
      `len=${winner.length} chars: ${winner}`,
  );
}

main();
