# Bargain Beacon — Real Black Friday Deal Finder

[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Bozet404/black-friday-deal-finder-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Bozet404/black-friday-deal-finder-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

A Black Friday and Cyber Monday deal finder with **42 real deals** checked on Black Friday itself, 27 Nov 2026. Every deal names its product, store, sale price, usual price, discount, store link, the time its price was checked, and the deal source that showed the price — plus an honest verdict on whether it is really a bargain (a 7% cut is labelled a routine sale, not a doorbuster).

## What it does

- **Search** deals by product, store, or category name — live, as you type.
- **Filter** by category (Audio, Laptops, TVs, Wearables & Tablets, Gaming & Toys, Home & Kitchen, Phones & Accessories), store (Amazon, Best Buy, Walmart, Target, B&H Photo), and discount band (50%+, 25–49%, 10–24%, under 10%).
- **New lows only** toggle for the three deals at their lowest price ever reported.
- **Sort** by best deal first, biggest % off, most dollars saved, or lowest/highest price.
- **Same product, compared** — four products sold at more than one store, side by side with the cheapest marked BEST.
- Filtered views are shareable links: the state lives in the URL hash (e.g. `#q=airpods&off=50`).

## How the prices were checked

Every price was read on 27 Nov 2026 from the deal source named on each card (retailer Black Friday releases, Tom's Guide, Mashable, 9to5Toys, 9to5Google, Benzinga, DealNews, and others). Discounts are computed from the two prices shown, so the math always adds up. Store links open the store's own search for that exact product so shoppers can see the live price before buying. Prices move fast on Black Friday — the site says so on every card.

## Run it

The site is static files under `app/` — no build step, no network requests:

```sh
npx serve app
# or: python3 -m http.server --directory app 8080
```

Then open http://localhost:8080 — it works on desktop and on a phone.

## Layout

- `main.ts` — entrypoint: copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.
- `app/index.html` — page structure and controls.
- `app/style.css` — all styling (system fonts only).
- `app/deals.js` — the 42 checked deals and their sources.
- `app/verdict.js` — the honest-deal verdict tiers, computed from the prices.
- `app/filters.js` — search, filter, sort, and cross-store compare logic.
- `app/render.js` — deal cards and the compare table.
- `app/app.js` — wiring: controls, URL-hash state, first paint.
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.
- `screenshots/` — real renders of this site in a browser.

Built for the [make.fun Black Friday deal finder bounty](https://make.fun/c/black-friday-deal-finder-01) (black-friday-deal-finder-01). MIT licensed.
