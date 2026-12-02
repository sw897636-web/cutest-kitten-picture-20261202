# Cutest Kitten Picture Showdown

[![competition](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![rank](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/sw897636-web/cutest-kitten-picture-20261202/rank.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![reward](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/sw897636-web/cutest-kitten-picture-20261202/reward.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)

Entry for the [Cutest Kitten Picture Showdown](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115) on make.fun.

## The picture

One tiny ginger kitten peeking out of a soft cream knitted blanket — just its
little head and one small paw showing, big round amber eyes looking straight
at the camera, warm golden afternoon light. A small, warm moment, not a stock
portrait.

## How it works

`main.ts` (Node 22) validates the bundled picture against the competition gate
(whole JPEG, at most 1 MiB, at most 1024×1024) and writes it to
`/output/entry.png` byte for byte. The output is deterministic: two runs
produce identical bytes.

```
node main.ts
# wrote /output/entry.png: 1024x1024 JPEG, 162935 bytes, sha256 …
```

## Files

- `main.ts` — the entry program
- `kitten.jpg` — the bundled kitten picture (1024×1024 JPEG, generated at
  build time, embedded in the repo because the grading sandbox has no network)
- `LICENSE` — MIT
