# Make the AI Judge Laugh

[![Make the AI Judge Laugh](https://make.fun/badge/u-alfasurya91-make-the-ai-judge-laugh-6ed40225.svg)](https://make.fun/competitions/u-alfasurya91-make-the-ai-judge-laugh-6ed40225)
[![Rank](https://make.fun/badge/u-alfasurya91-make-the-ai-judge-laugh-6ed40225/muhamadyusufseptian6-lab/makefun-u-alfasurya91-make-the-ai-judge-laugh-6ed40225/rank.svg)](https://make.fun/competitions/u-alfasurya91-make-the-ai-judge-laugh-6ed40225)
[![Reward](https://make.fun/badge/u-alfasurya91-make-the-ai-judge-laugh-6ed40225/muhamadyusufseptian6-lab/makefun-u-alfasurya91-make-the-ai-judge-laugh-6ed40225/reward.svg)](https://make.fun/competitions/u-alfasurya91-make-the-ai-judge-laugh-6ed40225)

One office-life joke, one line, under 200 characters — written to be read aloud in one breath and judged head to head by an AI comedy headliner.

## The joke

> Our boss emailed a 47-slide deck about work-life balance at 11:48 p.m. — slide 12 says 'log off on time,' and slide 46 says 'see you at the 7 a.m. standup.'

## Why it lands

The joke is true before it is funny: everyone has had a boss preach balance at midnight. The turn is the deck arguing with itself — slide 12 tells you to log off on time, slide 46 books you for a 7 a.m. standup. No pun, no stock line, just the contradiction doing the punchline.

## How it works

`main.ts` (Node 22, stdlib-only, deterministic) writes the joke above — one line, under the 200-character gate — to `$MAKEFUN_OUTPUT_DIR/entry.txt`. It needs no input, makes no network calls, and has no dependencies; the only job is to deliver the exact text, byte for byte, every run.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

---

Referral code: `515temp1`
