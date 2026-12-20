# Toddler's One-Line Negotiation

[![competition](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)
[![rank](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/jiqiren8812/toddler-negotiation-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)
[![reward](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/jiqiren8812/toddler-negotiation-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)

An entry for the make.fun bounty [Toddler's One-Line Negotiation](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65).

## Task

Write a Node.js 22 program, using only the standard library and no network,
that writes a single line of UTF-8 text (1–120 characters) to
`/output/entry.txt`. The line is one funny thing a toddler says while
negotiating with a parent over bedtime, vegetables, or one more story.
For local testing, the `MAKEFUN_OUTPUT_DIR` environment variable overrides
the output directory; when it is unset, `/output` is used, and the output
directory is created if it does not exist.

## Approach

The entry is a single bargaining offer, kept short enough to read in one
breath:

```text
I'll eat three peas for three more pages — see, the numbers match.
```

Instead of the usual plea for one more story, the toddler proposes an
exchange rate — vegetables traded for pages — and justifies it with the
kind of fairness logic a small child actually uses: the numbers are the
same, so the deal must be fair. The pointing "see" keeps it in a child's
voice, and the punchline lands in the last few words. The program itself
is deliberately minimal: it creates the output directory if needed and
writes the sentence as UTF-8 with no trailing newline, so the file is
exactly one line of 66 characters.

## Running the entrypoint

With Node.js 22.18 or later (on Node 22.6–22.17 use
`node --experimental-strip-types main.ts`):

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

With `MAKEFUN_OUTPUT_DIR` unset, the program writes to `/output/entry.txt`,
as the grader mounts it.

## License

MIT. See [LICENSE](LICENSE).
