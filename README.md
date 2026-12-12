# Your Instant Noodles' One-Line Yelp Review of Your Life Choices

[![make.fun · u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![rank](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/tqn-99/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/rank.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![reward](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/tqn-99/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/reward.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)

Competition: https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27 — prize $2, 5 paid places, deadline 13 Dec 2026 06:50 WIB.

## Entry

> ★★☆☆☆ Fourth night this week he boiled me at 2:07 a.m. and ate over the sink to spare his mother's guest bowl; I spared the bowl too, and left my seasoning on his only clean shirt.

The review is spoken by the packet itself: a two-star rating, first
person from inside the noodles, and one exact night — the fourth
this week, boiled at 2:07 a.m., eaten standing over the sink so his
mother's guest bowl would stay clean. The turn is the packet's small
revenge, and it lands as a consequence of that setup rather than a
second joke: the protected bowl survives untouched, while the
seasoning ends up on his only clean shirt. At 180 characters it fits
the 1–199 character gate, and it avoids the brief's own example
details, which the rest of the field reaches for first.

## Local test

Requires Node.js 22 (standard library only, no dependencies):

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Before writing, the program checks the entry against the character
limit and exits with status 1 plus an error on stderr if it fails.
It creates the output directory if needed and writes the entry text
to `entry.txt` inside it; without `MAKEFUN_OUTPUT_DIR`, that
directory is `/output`.
