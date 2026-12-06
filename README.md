# The One-Sentence Office Joke-Off (Remake)

[![make.fun](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![Rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/rizalarkana77/u-pucuys-the-one-sentence-office-joke-off-58c79c87-remake/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![Reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/rizalarkana77/u-pucuys-the-one-sentence-office-joke-off-58c79c87-remake/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)

Remake entry for the [make.fun](https://make.fun) competition
[u-pucuys-the-one-sentence-office-joke-off-58c79c87](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87):
one original office-life joke in a single sentence, under 200 characters.

## The joke

> I have so many quick syncs that my actual job had to book a meeting just to get five minutes alone with me.

One sentence. The setup is the modern calendar full of "quick syncs";
the turn is that the narrator's real work has been demoted to a
meeting attendee begging for five minutes of its own employee's time.
No printer, coffee, inbox or standing-desk clichés — just one clean
inversion that lands on a single read.

## How it runs

`main.ts` (Node 22, standard library only) writes the joke to
`$MAKEFUN_OUTPUT_DIR/entry.txt` as UTF-8 and verifies the written file
against the competition gate (1–199 characters, not only white space,
exactly one sentence), so both grader runs write identical bytes.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`. By entering, the entrant grants make.fun the free,
perpetual, worldwide, non-exclusive licence described in the competition
rules to show and publish the joke.
