# Day 1–2 Real Launch Numbers: 199 Pageviews, 17.4K YouTube Views, $0 Revenue — And the Exact Funnel Fix We Shipped

*Every launch metric, including zero sales, why passive traffic leaked to zero conversions, and the four-part conversion overhaul we deployed live.*

By StaRK Systems · Dec 22, 2026 · 4 min read · All levels  
Originally published at [https://stark-bot.com/blog/launch-stats-and-conversion-teardown/](https://stark-bot.com/blog/launch-stats-and-conversion-teardown/)

---

Most launch posts show only the good numbers. Here are all of ours from the first two days after launch, including the one that hurt: **$0 in sales**. We lay out the raw metrics, explain why traffic did not turn into buyers, and document the four-part conversion fix we shipped live on December 21–22, 2026.

## Part 1 — The raw numbers

All figures are as of December 21, 2026, measured in PostHog, YouTube Studio, X and Gumroad.

| Channel | Metric | Value | Notes |
| --- | --- | --- | --- |
| tools.stark-bot.com | Pageviews in 24h | 199 | PostHog, right after launch |
| tools.stark-bot.com | Unique visitors in 24h | 62 | PostHog, right after launch |
| YouTube · StaRK Systems | Views | 17,459 | Automated daily Shorts pipeline |
| YouTube · StaRK Systems | Subscribers | 27 |  |
| X · @StaRKCryptoBots | Followers | 12 |  |
| X · @StaRKCryptoBots | Posts | 450+ | Shifted from generic promos to live-scanner receipt quotes and replies |
| Gumroad · starksystems | Products live | 8 | Including Free Perp Sizer Lite, $12 Polymarket Edge Workbook, $15 India Crypto Tax Tracker, $19 Quant Trader Toolkit, $12/mo Pro Alerts |
| Gumroad · starksystems | Sales, Day 1–2 | 0 | The conversion leak |
| Hosting | Monthly cost | $0 | GitHub Pages + Cloudflare Pages |

- **199** tools pageviews in 24h
- **17,459** YouTube views
- **12** X followers on @StaRKCryptoBots
- **$0** Gumroad revenue, Day 1–2

## Part 2 — What we launched

- **[stark-bot.com](https://stark-bot.com/)**: the hub, with live desks and a services page, on GitHub Pages.
- **[tools.stark-bot.com](https://tools.stark-bot.com/)**: 36 free crypto quant calculators and live browser scanners on Cloudflare Pages, no sign-up required.
- **[@Starkquantalerts_bot](https://t.me/Starkquantalerts_bot)**: a Python Telegram alert bot with local SQLite and live MongoDB Atlas sync.
- **[@starkquantfeed](https://t.me/starkquantfeed)**: a public channel with delayed scanner results.
- **[Gumroad store](https://starksystems.gumroad.com)**: eight digital products and the Pro Alerts subscription.

The engineering worked. The scanners were live and showing real data: 248 active cross-venue funding-arb pairs across Hyperliquid, Lighter, Binance, Bybit and dYdX, and 10 live Polymarket edges, including a 4.93% executable Dutch-book spread. The problem was what happened *after* someone arrived.

## Part 3 — Why passive traffic leaked to zero conversions

Traffic arrived, looked around, and left without a next step. Looking at the funnel end to end, we found four leaks:

1. **No clear next action above the fold.** Visitors landed on useful tools, but the path to alerts, products or Pro was not right in front of them when they arrived.
2. **Weak link previews.** Links shared on X did not render a strong branded preview card, so posts linking to the tools had less reason to be clicked.
3. **A cold bot start.** Someone who opened the Telegram bot from X or the site was not immediately shown the live data that made the tools interesting.
4. **No offer for people who want it built for them.** Some visitors are businesses or projects, not traders. There was no clear page telling them we build these systems for clients.

On X there was a related lesson. The account had published 450+ posts but had 12 followers. Volume alone did not build reach, so we changed the content: fewer generic promotions, more **receipt quotes and replies** that add a real, current scanner reading to conversations already getting views.

> **The lesson:** Building the product is half the job. If every step after the first click is missing or unclear, even real traffic converts at zero.

## Part 4 — The four-part conversion overhaul we shipped

### Fix 1: Above-the-fold conversion bar

We added a conversion bar above the fold on the tools homepage and on the Funding Scanner, Polymarket Scanner and OI/Basis Scanner pages. It offers:

- **Free Telegram Alerts**, linking to `@Starkquantalerts_bot?start=tools`;
- **Hyperliquid, Lighter and Polymarket** link pills next to the data;
- a **Pro Alerts ($12/month)** call to action;
- PostHog tracking of each click as `tools_cta_click`.

### Fix 2: Custom X preview card

We designed a **1200×630 `og-card.png`** and added Open Graph and Twitter card tags across the four main tools pages, so every link shared on X shows a crisp card. We verified the image live (HTTP 200, `image/png`).

### Fix 3: Instant-alpha `/start` onboarding

We upgraded the bot's `/start` so new users immediately see the **top 2 live perp funding-arb spreads** and the **top 2 Polymarket edges**, followed by one-tap buttons for Hyperliquid, Lighter, Polymarket, the live web matrix and Pro Alerts. The bot was restarted cleanly with no errors.

### Fix 4: Productized B2B services page

We published [stark-bot.com/services/](https://stark-bot.com/services/) with three fixed-price offers: an **AI Voice Receptionist** ($299 setup + $99/month), a **Shorts Pipeline** ($249 setup + $99/month) and **Custom Quant Bots** (from $499).

| Leak | Fix shipped | How we measure it |
| --- | --- | --- |
| No next action above the fold | Conversion bar on home + 3 scanner pages | `tools_cta_click` events in PostHog |
| Weak link previews | 1200×630 OG card on 4 pages | Link preview rendering; clicks from X |
| Cold bot start | Instant-alpha `/start` with live data | Bot starts by `?start=` source |
| No client offer | Services page with fixed pricing | Service enquiries |

## Part 5 — What we are watching next

- Conversion bar clicks by button (`tools_cta_click`).
- New bot users and which source they came from (`tools`, `feed`).
- First Gumroad sale and which product it is.
- Service enquiries from the new services page.
- Whether receipt-style posts on X bring more visitors than generic promos did.

We will publish the follow-up numbers here, good or bad. For how the whole system is built, read [Playbook 1](https://stark-bot.com/blog/zero-dollar-crypto-quant-stack/); for the grants that keep it at $0, read [Playbook 2](https://stark-bot.com/blog/solo-builder-ai-grants-playbook/).

**See the live scanners.** Free, no sign-up, real-time data. [Open tools.stark-bot.com](https://tools.stark-bot.com/) · [Free Telegram alerts](https://t.me/Starkquantalerts_bot?start=blog)

Educational content only. Nothing here is financial advice.

**Keep going.** Explore the live tools or get the alerts in Telegram. [See the upgraded tools](https://tools.stark-bot.com/) · [Work with us →](https://stark-bot.com/services/)

---

More build-in-public playbooks: [stark-bot.com/blog](https://stark-bot.com/blog/) · Free tools & live scanners: [tools.stark-bot.com](https://tools.stark-bot.com/) · Follow [@StaRKCryptoBots on X](https://x.com/StaRKCryptoBots)
