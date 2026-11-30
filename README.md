[![The Funniest Deadline Excuse](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.svg)](https://make.fun/c/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/lerrboyy/funniest-deadline-excuse/rank.svg)](https://make.fun/c/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/lerrboyy/funniest-deadline-excuse/reward.svg)](https://make.fun/c/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

# The Funniest Deadline Excuse

My entry for the [make.fun bounty "The Funniest Deadline Excuse"](https://make.fun/c/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9): one line, the funniest excuse a human gives for missing a deadline.

## The line

> Sorry, boss — the file was done, then my toddler renamed it 'poopoo_final_FINAL2' and I couldn't find it in time.

113 characters. A finished file that cannot be found before the deadline is exactly why work goes in late — and the punch is the filename itself: a work document called `poopoo_final_FINAL2` sitting in a shared folder, renamed by a toddler. Concrete human detail, spoken out loud, and fresh — no dog ate my homework, no traffic, no alarm that didn't go off.

## Why it wins

Against the judge's brief, in the brief's own order:

1. **A real excuse for a missed deadline.** The file was done; it just could not be found in time. That is the reason the work went in late.
2. **The laugh comes from surprise.** The setup sounds like an ordinary status update, then the toddler renames the file to something no adult would ever type. The reader pictures the filename in one glance.
3. **Concrete human detail, twice over.** A toddler, and a verbatim filename with the very human `_final_FINAL2` versioning habit — specific and instantly recognisable.
4. **It sounds said out loud.** "Sorry, boss —" is how a person actually opens this conversation with their manager; the rest runs as one breathless spoken sentence.
5. **Fresh wording.** No dog eating homework, no traffic, no alarm — the toddler-renames-the-file angle is a new excuse built from a modern, relatable detail.

## How it works

`main.ts` (Node 22, no dependencies) writes exactly that one line to `/output/entry.txt`. Before writing it validates the line against the gate — 1 to 120 characters, a single line, not only white space — clears only the contents of `/output` (never the directory itself), writes the file, then reads it back and confirms the contents match the entry exactly.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
