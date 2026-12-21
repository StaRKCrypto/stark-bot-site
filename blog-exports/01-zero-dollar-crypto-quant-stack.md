# How We Built a $0/mo Crypto Quant Tools & Real-Time Alerts Stack (Full Architecture & Pipeline)

*The full architecture behind stark-bot.com, tools.stark-bot.com and @Starkquantalerts_bot: static scanners on free hosting, a Python Telegram bot with SQLite and MongoDB Atlas sync, the affiliate and Pro funnel, and the deployment checklist.*

By StaRK Systems · Dec 22, 2026 · 10 min read · Intermediate  
Originally published at [https://stark-bot.com/blog/zero-dollar-crypto-quant-stack/](https://stark-bot.com/blog/zero-dollar-crypto-quant-stack/)

---

This is the full build log of the StaRK Systems quant stack: a free tools site, four live market scanners and a Telegram alert bot that together cost **$0 per month in hosting**. Every piece below is running in production today, and every number is one we measured ourselves between December 21 and 22, 2026. Work through the four modules in order and you can rebuild the same pipeline for your own market, community or product.

> **What you will have at the end:** A static tools site on free hosting, browser-side live scanners that need no sign-up, a Python Telegram bot with local and cloud storage, and a funnel that turns scanner visitors into alert subscribers and buyers.

## Overview — The pipeline in one picture

The stack is deliberately split into a **stateless front end** (static files, nothing to patch or scale) and a **stateful alert layer** (one small Python process with a database). Data flows like this:

1. **Public market data** from perpetual-futures venues (Hyperliquid, Lighter, Binance, Bybit, dYdX) and Polymarket.
2. **Browser scanners** on [tools.stark-bot.com](https://tools.stark-bot.com/) fetch and rank that data client-side, so visitors see live numbers without an account.
3. **Python alert bot** [@Starkquantalerts_bot](https://t.me/Starkquantalerts_bot) runs the same scans on a schedule and stores snapshots.
4. **Storage**: local SQLite for speed, with live sync to MongoDB Atlas in the cloud.
5. **Distribution**: Telegram alerts, the public delayed feed [@starkquantfeed](https://t.me/starkquantfeed), and posts on X that quote real scanner output.
6. **Monetisation**: Pro Alerts at $12/month on Gumroad, digital quant products, and done-for-you builds on [stark-bot.com/services](https://stark-bot.com/services/).

| Layer | Where it runs | Hosting cost | What it serves |
| --- | --- | --- | --- |
| Hub site | GitHub Pages (`stark-bot-site`) | $0/mo | [stark-bot.com](https://stark-bot.com/), [/desks/](https://stark-bot.com/desks/), [/services/](https://stark-bot.com/services/), this blog |
| Tools & scanners | Cloudflare Pages (`stark-tools`) | $0/mo | 36 free crypto quant calculators and live browser scanners |
| Alert bot | Python process + SQLite | $0 extra | @Starkquantalerts_bot |
| Cloud database | MongoDB Atlas (Startups credits) | Covered by grant | Live `stark_alerts` sync and 30-day scan history |
| Analytics | PostHog | Free tier | Pageviews, visitors and CTA clicks |

## Module 1 — Static scanners on Cloudflare Pages

**Goal:** give traders something useful in the first five seconds, with no sign-up, no server and no monthly bill.

### 1.1 Why static first

A static site is a folder of HTML, CSS and JavaScript served from a CDN. There is no backend to keep alive, nothing to scale when a post goes viral, and the free tiers of GitHub Pages and Cloudflare Pages cover it. Our hub, [stark-bot.com](https://stark-bot.com/), is on GitHub Pages. The heavier tools site, [tools.stark-bot.com](https://tools.stark-bot.com/), is on Cloudflare Pages.

### 1.2 Calculators: deterministic math in the browser

The tools site ships **36 free crypto quant calculators**. Calculators are the easiest win because they only need the visitor's own inputs. Examples we run:

- **India 1% TDS / Crypto Tax** calculator, for the 1% tax deducted at source on crypto transfers in India.
- **Hyperliquid Liquidation** calculator, to estimate liquidation price before opening a leveraged perp.
- **Kelly** criterion sizing, **DCA** planning and **Impermanent Loss** calculators.

Each calculator is its own page with its own title and description, which gives search engines and shared links a specific landing page instead of one generic homepage.

### 1.3 Live scanners: the reason people come back

Calculators are useful once. Scanners change every minute, so they bring people back. We run three live scanners that do their work in the visitor's browser:

| Scanner | What it looks for | Live reading (Dec 21–22, 2026) |
| --- | --- | --- |
| [Live Perp Funding Rate Scanner](https://tools.stark-bot.com/live-funding-rate-scanner) | Cross-venue funding-rate gaps on the same perp | 248 active pairs across 5 venues, 99 with a Hyperliquid or Lighter leg |
| [Live Polymarket Mispricing & Dutch-Book Scanner](https://tools.stark-bot.com/polymarket-live-scanner) | Outcome prices that do not add up | 10 live edges; top 4.93% executable Dutch-book |
| [Live Perp OI / Volume / Spot-Perp Basis Scanner](https://tools.stark-bot.com/perp-oi-basis-scanner) | Open-interest, volume and basis shifts | Live |

### 1.4 How a funding-arbitrage scan works

Perpetual futures use a periodic *funding rate* exchanged between longs and shorts to keep the perp price near spot. Different venues compute and settle funding differently, so the same asset can pay very different funding on Hyperliquid than on Bybit. A funding-arb scan does four things:

1. Pull the current funding rate for each perp from each venue's public API.
2. Normalise every rate to the same unit (for example annualised APR), because venues quote funding over different intervals.
3. Match the same asset across venues and compute the gap between the highest and lowest funding.
4. Rank pairs by the size of the gap and show which leg is on which venue.

Right now the scan tracks **248 active cross-venue funding-arb pairs** across Hyperliquid, Lighter, Binance, Bybit and dYdX, and **99 of them have a Hyperliquid or Lighter leg**. One example from our live scan: FET funding on Hyperliquid at about −526% APR against about −4% APR on Bybit. Gaps like that are exactly what the ranking surfaces first.

### 1.5 How a Dutch-book scan works

On a prediction market where exactly one outcome must win, buying YES on every outcome costs the sum of all YES ask prices and pays out $1. If that sum is below $1, the difference is a *Dutch-book* edge before fees and slippage. Our Polymarket scanner checks multi-outcome markets for this. It is currently flagging **10 live edges**; the top one is a **4.93% executable Dutch-book spread** on the 61-outcome "Presidential Election Winner 2028" market, where all YES asks summed to $0.953.

> **Be honest about edges:** An edge on screen is not profit in hand. Fees, slippage, order-book depth and execution time all eat into it. We label our numbers as scanner readings, and nothing on our sites is financial advice.

### 1.6 Module 1 checklist

- Pick a free static host (GitHub Pages for the hub, Cloudflare Pages for the tools).
- Ship calculators as separate pages, each with its own title and description.
- Add at least one live scanner that changes often enough to reward repeat visits.
- Normalise units before comparing venues.
- Show the data timestamp or "live" state so readers trust the numbers.
- Add a custom domain and HTTPS.

## Module 2 — Python Telegram bot + SQLite + MongoDB Atlas sync

**Goal:** move from "come and look" to "we tell you", and keep a history of what the scanners saw.

### 2.1 The bot

[@Starkquantalerts_bot](https://t.me/Starkquantalerts_bot) is a Python Telegram bot. Telegram is a good alert channel for traders: it is free, push notifications are instant, and inline buttons let a message carry its own calls to action.

### 2.2 Two layers of storage

- **Local SQLite** is the bot's fast, zero-dependency working store. It lives next to the process and needs no network.
- **MongoDB Atlas** is the cloud copy. The bot syncs live to Atlas, so the data survives a machine failure and can be read by other tools.

Atlas runs on its free and startup-credit tiers for us (see [Playbook 2](https://stark-bot.com/blog/solo-builder-ai-grants-playbook/)), which is what keeps this layer at $0.

### 2.3 Resilient connections with DNS-over-HTTPS

Connecting to Atlas normally starts with an SRV DNS lookup. On some networks that lookup fails or is slow. Our bot has a **DNS-over-HTTPS SRV fallback**: if the normal lookup fails, it resolves the SRV record over HTTPS instead, so the cloud sync keeps working. This is the kind of small reliability detail that decides whether a bot quietly stops syncing overnight.

### 2.4 Scan history with a 30-day TTL

Each scan writes a snapshot into a `scan_history` collection with a **30-day TTL** (time-to-live). Old snapshots expire automatically, so the history stays useful for reviewing what the scanners flagged without growing forever or eating the storage budget.

*Conceptual shape of a snapshot (illustrative)*

```
{
  "scanned_at": "<timestamp>",
  "scanner": "funding_arb",
  "pairs_tracked": 248,
  "top": [ { "asset": "FET", "venue_a": "Hyperliquid", "venue_b": "Bybit" } ]
}
```

### 2.5 Instant-alpha onboarding

The first message a new user sees decides whether they stay. Our `/start` handler was upgraded so that anyone arriving from X or the website immediately gets:

- the **top 2 live perp funding-arb spreads**,
- the **top 2 Polymarket edges**,
- one-tap inline buttons for **Hyperliquid**, **Lighter**, **Polymarket**, the **live web matrix** and **Pro Alerts** ($12/month on Gumroad).

The user sees real, current value before being asked for anything.

### 2.6 The public proof channel

[@starkquantfeed](https://t.me/starkquantfeed) is a public channel that posts **delayed** scanner results. It works as proof: anyone can see what the system finds without subscribing. Each post funnels readers to `@Starkquantalerts_bot?start=feed`, so the bot knows the user came from the feed.

**Try the onboarding yourself.** Open the bot and press Start to see the live top spreads and edges. [Open @Starkquantalerts_bot](https://t.me/Starkquantalerts_bot?start=blog)

### 2.7 Module 2 checklist

- Keep a local store (SQLite) so the bot works even if the cloud is unreachable.
- Sync to a cloud database for durability.
- Add a DNS fallback if your host's DNS is unreliable.
- Put a TTL on history collections.
- Make `/start` deliver value immediately.
- Use `?start=` parameters to tag where each user came from.
- Keep bot tokens in restricted files, never in git (see Module 4).

## Module 3 — Affiliate and Pro funnel

**Goal:** turn free traffic into subscribers, affiliate clicks and paying users without nagging.

### 3.1 The above-the-fold conversion bar

After launch, the tools site got visitors but no sales (the full story is in [Playbook 3](https://stark-bot.com/blog/launch-stats-and-conversion-teardown/)). The fix was a conversion bar placed above the fold on the homepage and on each live scanner page. It contains:

- **Free Telegram Alerts**, linking to `@Starkquantalerts_bot?start=tools` so sign-ups from the tools site are tagged.
- **Hyperliquid, Lighter and Polymarket** link pills, placed right next to the scanner data they relate to.
- A **Pro Alerts ($12/month)** call to action.
- PostHog tracking of every click as a `tools_cta_click` event, so we can see which button people actually use.

### 3.2 Link previews on X

When a link is shared on X, the preview card decides whether people stop scrolling. We added a custom **1200×630 `og-card.png`** with Open Graph and Twitter card tags on all four main tools pages, so every shared link renders a crisp branded card instead of a blank box.

### 3.3 Products

Our Gumroad store, [starksystems.gumroad.com](https://starksystems.gumroad.com), has eight products live, including:

| Product | Price | Role in the funnel |
| --- | --- | --- |
| Free Perp Sizer Lite | Free | Low-friction first download |
| Polymarket Edge Workbook | $12 | For prediction-market traders |
| India Crypto Tax Tracker | $15 | Companion to the India tax calculator |
| Quant Trader Toolkit | $19 | Bundle for active traders |
| Pro Alerts | $12/mo | Recurring subscription |

### 3.4 Done-for-you services

The same pipeline is also a portfolio. [stark-bot.com/services/](https://stark-bot.com/services/) packages it as three fixed-price services: an **AI Voice Receptionist** ($299 setup + $99/month), a **Shorts Pipeline** ($249 setup + $99/month) and **Custom Quant Bots** (from $499). For a solo builder, one client project can be worth more than months of passive product sales.

### 3.5 Receipts instead of promos

On X, generic promotional posts did little for an account with 12 followers. We shifted to **receipt posts**: replies and quote-posts under relevant high-view threads that cite a real, current scanner reading, such as "248 cross-venue funding-arb pairs, 99 with a Hyperliquid or Lighter leg", with a link to the live board. A receipt is useful to the reader even if they never click.

## Module 4 — Deployment and monitoring checklist

### 4.1 Deployment

- Hub site: commit to the `main` branch of the GitHub Pages repository; Pages publishes automatically.
- Tools site: deploy the built bundle to the Cloudflare Pages production branch.
- Keep a `CNAME` file (GitHub Pages) or custom-domain setting (Cloudflare Pages) for each domain.
- Keep a `sitemap.xml` and update it when you add pages.
- Never force-push the published branch.

### 4.2 Verify every deploy

*Check status codes after publishing*

```
for u in https://stark-bot.com/ https://stark-bot.com/blog/ https://tools.stark-bot.com/; do
  printf "%s  " "$u"; curl -s -o /dev/null -w "%{http_code}\n" "$u"
done
```

- Every new URL returns HTTP 200.
- The OG image URL returns 200 with `image/png`.
- Send `/start` to the bot after a restart and confirm the live data appears.
- Check the bot logs for sync errors after deploy.

### 4.3 Monitoring

- PostHog pageviews and unique visitors per day.
- PostHog CTA click events (`tools_cta_click`, `blog_cta_click`) to see which buttons work.
- Bot `?start=` sources (tools, feed, blog) to see which channel brings users.
- Gumroad sales, checked against traffic, to catch conversion leaks early.

### 4.4 Security basics

- A unique password for every service, kept in a password vault.
- A $0 billing cap or limit wherever a card is attached to a free tier.
- Secret files set to mode `600` and never committed to git.
- No keys, tokens or wallet secrets in front-end code, logs or screenshots.

## Results — Where the stack stands

On December 21, 2026, the day after launch, [tools.stark-bot.com](https://tools.stark-bot.com/) recorded **199 pageviews from 62 unique visitors in 24 hours** (PostHog). Sales were still zero, which is why the funnel work in Module 3 matters as much as the engineering. The honest numbers and what we changed are covered in [Playbook 3](https://stark-bot.com/blog/launch-stats-and-conversion-teardown/).

Educational content only. Nothing here is financial advice. Scanner readings change constantly and past readings do not predict future results.

**Keep going.** Explore the live tools or get the alerts in Telegram. [Try the live scanners](https://tools.stark-bot.com/) · [Get free Telegram alerts](https://t.me/Starkquantalerts_bot?start=blog)

---

More build-in-public playbooks: [stark-bot.com/blog](https://stark-bot.com/blog/) · Free tools & live scanners: [tools.stark-bot.com](https://tools.stark-bot.com/) · Follow [@StaRKCryptoBots on X](https://x.com/StaRKCryptoBots)
