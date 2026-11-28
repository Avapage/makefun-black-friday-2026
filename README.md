[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Avapage/makefun-black-friday-2026/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Avapage/makefun-black-friday-2026/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# DealVerdict — Black Friday 2026, checked deal by deal

A static Black Friday deal finder: **33 real deals**, every price checked
on 28 November 2026, each with a verdict on whether the cut is real.

## What it is

Most deal boards dump a sale price next to a crossed-out "was" price and
call it a deal. DealVerdict adds the missing step: a verdict, computed from
the discount against the listed usual price and stated plainly on every
card — **DEEP CUT** (50%+ off), **REAL DEAL** (30–49%), **SOLID** (20–29%),
**MILD** (under 20%). The board totals it up: 33 deals, 40% average
discount, $13,043 of savings if you bought one of each, 10 deep cuts.

## What's on the board

- **33 deals across 8 categories** — Audio, TVs, Gaming, Laptops, Phones,
  Home, Wearables, Streaming — from Amazon, Walmart, Best Buy and Target.
- **Every deal verified in-session:** each price was read off a live deals
  source on 28 November 2026 (The Shortcut's Black Friday hub, Yahoo
  Shopping's roundup, svrdeals' Walmart list, Smart Spending Resources,
  CashbackIndex, or a live price check from 27 November). Each card shows
  when it was checked and the source that showed it.
- **Search and filters that work:** full-text search, category chips, store
  and minimum-discount filters, a "real deals only" toggle, and sorting by
  biggest % off, biggest dollars saved, price, or name.
- **Deal pages:** every card opens a detail view with the verdict explained,
  the savings math, check time and source, a "View at store" link (the
  store's own search for that product), and similar deals in the category.
- **A countdown to the end of Cyber Monday** (Monday 30 November 2026),
  plus the sale end dates per store.
- **Phone layout:** the board reflows to one column on a phone, with the
  filters stacked and tappable.

## How a deal earns its verdict

1. **Found, not invented.** No product, store, price or link here comes
   from memory or guesswork — each was shown by a store page or deals
   roundup when checked.
2. **Checked, with a time.** Every card carries its check timestamp
   (28 Nov 2026, 01:15 UTC) and its source. Prices move and stock runs
   out — confirm at checkout.
3. **Verdict from the cut.** The verdict is the discount against the listed
   usual price. We do not claim a historic-low check we did not run.

## Run it

Static files, no build step, no network request at run time:

```sh
node serve.ts        # serves app/ on http://localhost:8080
```

or open `app/index.html` directly. The program at `main.ts` (Node 22)
copies `app/` and `screenshots/` to `/output` and writes
`/output/dossier.json` via the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the entrypoint: hands in the site, screenshots and dossier.
- `app/` — the site: `index.html`, `style.css`, `main.js`, `data.js`
  (the 33 checked deals).
- `screenshots/` — 3 real renders of the site (desktop list, desktop deal
  page, phone list). `shots.json` says which views they show.
- `vendor/makefun-frontend.ts` — make.fun's dossier library, unchanged.

DealVerdict is an independent board built for the make.fun Black Friday
bounty. Not affiliated with Amazon, Walmart, Best Buy or Target.
