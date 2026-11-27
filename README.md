# TKR Al Khobar — official bilingual website (EN / AR, RTL)

Static site (HTML + CSS + vanilla JS), no build step, no secrets in the front end. Hosting: Vercel (as today); works on any static host.

## Run locally
    python3 -m http.server 8000      # open http://localhost:8000  (Arabic: /ar/)
Open it through a server (the menu loads `data/menu.json` with fetch()).

## Deploy (Vercel)
Push this folder to the GitHub repo connected to Vercel, or `vercel --prod`. `vercel.json` adds security + cache headers;
Before using a custom domain, replace `https://tkr-al-khobar.vercel.app` in: `index.html`, `tools/build_pages.js`, `sitemap.xml`, `robots.txt`; then run `node tools/build_pages.js`.

## What the website does
- **Order on WhatsApp:** customers add dishes (Half/Full where applicable) to a cart, enter name + method + notes, and the full order (items, quantities, prices, total, notes) opens in WhatsApp to **+966 54 599 0754**, in English or Arabic. Cart is remembered in the browser.
- **Reserve a table:** name, date, time, guests, notes -> WhatsApp message to the same number.
- **Order by phone:** `tel:` buttons (+966 54 599 0754).
- Nothing is ever shown as "confirmed": the site says the restaurant must confirm every order and reservation. WhatsApp links only *prefill* a message; the customer presses Send.
- Settings (number, order methods, URL length limit) are in the `CFG` block at the top of `app.js`.

## Google reviews
The review cards are a saved selection of public Google reviews (as of 26 Nov 2026) with the 4.5 / 346 rating; they do not update by themselves. The "View all Google reviews" button opens the TKR Al Khobar Google Maps listing so customers always see every current review. No Google API key or paid service is used. To refresh the cards, edit `REVIEWS`/`RATING` in `app.js`.

## SEO build step
`index.html` is the template for both languages. After editing `index.html`, `app.js` text or `data/menu.json`, run `node tools/build_pages.js` — it regenerates `index.html` and `ar/index.html` (translated static text, pre-rendered menu for crawlers, per-language title/description/canonical). See `SEO-REPORT.md`.

## Structure
`index.html` (+ generated `ar/index.html`) · `styles.css` (logical properties; one stylesheet for LTR/RTL) · `app.js` (translations, menu, cart, WhatsApp, gallery, reviews, reservation) · `data/menu.json` (17 sections / 119 dishes) · `img/` · `vercel.json` · `tools/`.
