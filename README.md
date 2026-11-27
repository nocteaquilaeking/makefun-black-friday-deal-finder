# makefun-black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/nocteaquilaeking/makefun-black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/nocteaquilaeking/makefun-black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**Deal or No Deal?** — a Black Friday deal finder that answers its own name. It boards **47 real Black Friday 2026 deals from 5 stores** (Amazon, Best Buy, Walmart, Target, Newegg), every one read from a live deals roundup on Black Friday itself, 27 November 2026, and checked against a second source wherever two disagreed. Each deal carries its sale price, its usual price, the time it was checked, the roundup it was read in, and a link to the store's own search for that exact product.

What makes it a finder, not a list:

- **A verdict on every deal.** The discount is computed, never asserted: 60%+ off or an all-time low is a REAL DEAL, 40–59% is a real deal, 25–39% is solid, under 25% is flagged MILD — CHECK AGAIN. Five deals carry an all-time-low flag, only where a source says so.
- **Live search and filters** by category (8), store (5) and discount tier, with sorting by biggest % off, most dollars saved, or price — all re-rendering in place.
- **Top 10 by discount** — the deepest cuts on the board, ranked: TCL 55" QM8CG at −70%, Hisense 98" QD5 at −68%, Beats Studio Pro at −67%.
- **Best deals under your budget** — a slider that ranks what fits what you can spend.
- **Deal detail pages** with the full price breakdown, the verdict and its reasoning, the source roundup, the check time, and a "More in this category" row.
- **How we check** — the method, in the open: demand a stated "was" price, cross-check sources, time-stamp everything. Deals with no stated usual price were left out rather than listed on a guess.
- **A midnight-sale identity** — deep navy and black with amber gold and a loud discount red — and a phone layout that stays readable at 390 px.

Fast and self-contained: the whole app is 5 files, no framework, no network calls at runtime, works fully offline. Serve it with `node serve.ts` and open http://localhost:8080.

Built for the make.fun bounty [black-friday-deal-finder-01](https://make.fun/c/black-friday-deal-finder-01).
