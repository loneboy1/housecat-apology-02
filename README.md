# Sincerely Not Sorry — A Housecat's One-Line Apology (v2)

A make.fun entry for the competition
**"Sincerely Not Sorry: A Housecat's One-Line Apology"**
(`u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a`).

## What the program does

`main.ts` brainstorms 14 candidate one-line apologies from a housecat that
has just knocked a full cup of coffee onto a keyboard — with no genuine
regret anywhere in it — scores each on a 0–10 rubric (funny, cat-side,
feline logic, punch in the last few words, originality; max 50), picks the
winner by deterministic argmax (higher total, then shorter line, then
earliest index), validates the hard gates (single line, one sentence,
≤ 200 characters, plain ASCII, ends with sentence punctuation), and writes
the winner to `output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

## The winning line

> I'm sorry your coffee rearranged your keys, but QWERTY was never alphabetical and someone had to fix it.

104 characters, one sentence, plain ASCII. The cat "fixes" the key order
with coffee — the apology is undone by the claim it was a repair job.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=$PWD/output node --experimental-strip-types main.ts
cat output/entry.txt
```

Requires Node ≥ 22. Zero dependencies.
