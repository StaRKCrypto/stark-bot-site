# Building StaRK Systems in Public: 6 Local-First Pro Tools, Base USDC Payments, Free Grants & What's Next

*From free quant calculators to six standalone browser apps in a few days: what I built, how it runs, which grants actually came through, the honest launch numbers, and what ships next.*

By Avnish (StaRKCrypto) · StaRK Systems · Dec 23, 2026 · ~9 min read
Originally published at [https://stark-bot.com/blog/building-stark-systems-in-public.html](https://stark-bot.com/blog/building-stark-systems-in-public.html)

---

I'm a solo builder from Ahmedabad, India. I write code with AI tools every day, I trade perps, and over the last few days I went from shipping free crypto calculators to launching **six standalone, local-first apps**, each on its own `*.stark-bot.com` subdomain, each free to start, with no sign-up. This is the full log: where it started, what each app does, how the infrastructure works, which free grants and credits are actually live versus still pending, what the launch numbers really look like, and what comes next.

## TL;DR

- **6 live apps:** [SafeShare](https://safeshare.stark-bot.com), [VoiceDrop](https://voicedrop.stark-bot.com), [PerpLedger](https://perpledger.stark-bot.com), [WhalePulse](https://whalepulse.stark-bot.com), [DealDeck](https://dealdeck.stark-bot.com), [ClauseGuard](https://clauseguard.stark-bot.com).
- **Local-first:** files are processed in the browser. No accounts, no subscriptions.
- **Payments:** one-time lifetime Pro, paid in **USDC on Base** and verified on-chain automatically.
- **Today:** VoiceDrop got a big upgrade straight from Reddit feedback, and PostHog analytics went live on all 6 apps.
- **Grants:** Cartesia, MongoDB for Startups, PostHog for Startups and now PyAI for Startups are confirmed. Most other applications are still pending.
- **Numbers:** traffic is small and there are no paid Pro unlocks to report yet. I'd rather say that than inflate anything.

## 1. From Start to Now

Most of my earlier work was trading and quant tooling: support/resistance bots, funding-rate and liquidation scanners, a Polymarket weather bot, Telegram alert bots. That work turned into **[tools.stark-bot.com](https://tools.stark-bot.com)**, a hub of free crypto, perp, DeFi and Polymarket calculators plus live scanners, and the open-source [crypto-quant-calculators](https://github.com/StaRKCrypto/crypto-quant-calculators) on GitHub.

Around Dec 20–22 I also went through a big sweep of AI startup grants and free credit programs, and wrote up the architecture of the $0/month stack on the [blog](https://stark-bot.com/blog/).

On Dec 23 the focus shifted from tools *for me* to tools *anyone* can open in a browser:

1. **SafeShare and VoiceDrop** launched first: redact private info before you share a screenshot, and turn voice notes into summaries and replies.
2. **PerpLedger, WhalePulse, DealDeck and ClauseGuard** followed the same day, taking the same local-first idea to trading history, whale tracking, proposals and contracts.
3. Each app moved to its own subdomain (`safeshare.stark-bot.com`, `voicedrop.stark-bot.com`, and so on) on Cloudflare Pages.
4. Launch prices were set, and Pro unlocks in USDC on Base were wired in.
5. This evening, **VoiceDrop was upgraded based on a Reddit comment**, and **PostHog** was rolled out to all six apps.

The common thread: no sign-ups, no uploads to my servers, no monthly bill.

## 2. All 6 Live Standalone Apps

| App | What it does | Lifetime Pro (launch price) |
| --- | --- | --- |
| [SafeShare](https://safeshare.stark-bot.com) | Redact and scrub screenshots, images and documents locally | $9 (normally $19) |
| [VoiceDrop](https://voicedrop.stark-bot.com) | Voice notes → decisions, open questions, action items and a reply | $9 (normally $19) |
| [PerpLedger](https://perpledger.stark-bot.com) | Multi-venue perp PnL, funding and tax ledger | $79 (normally $149) |
| [WhalePulse](https://whalepulse.stark-bot.com) | Live Hyperliquid funding and whale wallet tracker | $49 (normally $99) |
| [DealDeck](https://dealdeck.stark-bot.com) | Proposals, scope and pricing from a messy brief | $79 (normally $149) |
| [ClauseGuard](https://clauseguard.stark-bot.com) | Contract and NDA red-flag scanner | $49 (normally $99) |

### SafeShare: private redaction — [safeshare.stark-bot.com](https://safeshare.stark-bot.com)

Drop a screenshot or PDF and SafeShare finds emails, phone numbers, card numbers, API keys, wallet addresses and IP addresses, then blurs, pixelates or blacks them out, and strips metadata. Everything happens on your device. I built it after nearly posting a screenshot with an API key still visible.

### VoiceDrop: voice notes → decisions and owners — [voicedrop.stark-bot.com](https://voicedrop.stark-bot.com)

VoiceDrop turns a voice note into a structured summary, action items and a reply draft, with transcription running in the browser.

**Shipped today from Reddit feedback:** a user pointed out that a flat summary isn't what you need after a call or a long voice note; you need to know what got decided, what's still unresolved, and who owns what. So VoiceDrop now outputs three clear sections:

- **What Was Decided**
- **Still Open**
- **Action Items & Owners**, with owner badges and due dates

It also adds **one-click Copy Reply**, an **Export .txt** button, and **`verify` flags**: uncertain names, dates and numbers are highlighted with an amber `verify` badge, and copied or exported text marks them as `[verify: ...]` so nothing shaky gets forwarded as fact.

### PerpLedger: perp PnL, funding and tax ledger — [perpledger.stark-bot.com](https://perpledger.stark-bot.com)

Drop trade and funding history from Hyperliquid, Lighter, Nado, dYdX or a generic perp CSV. PerpLedger detects the columns and builds a PnL dashboard (net realized PnL with funding and fees, win rate, profit factor, monthly and per-asset breakdowns), separates funding and liquidations, and exports an IRS Form 8949 tax CSV and a printable audit PDF. Your trade history never leaves the browser.

### WhalePulse: live funding and whale tracker — [whalepulse.stark-bot.com](https://whalepulse.stark-bot.com)

WhalePulse reads Hyperliquid's public API directly from your browser and refreshes every 60 seconds across 170+ markets: funding, annualized carry, open interest, and crowded-long / crowded-short lists. Paste any EVM address to see its live perp positions, with no wallet connection. Pro can generate a ready-to-run Python or Node.js alert script for Telegram or Discord that runs on your own machine.

### DealDeck: proposals, scope and pricing — [dealdeck.stark-bot.com](https://dealdeck.stark-bot.com)

Paste a rambling client email or voice-note transcript and DealDeck structures it into an executive summary, deliverables, out-of-scope items, three pricing tiers, a milestone timeline and payment details, in a live split-pane editor. Pro adds white-label PDF and HTML exports. **DealDeck launches on Product Hunt on Dec 24, 2026.**

### ClauseGuard: contract red-flag scanner — [clauseguard.stark-bot.com](https://clauseguard.stark-bot.com)

Paste or upload a freelance contract or NDA and ClauseGuard highlights risky clauses in a highlighted contract view, drafts a pushback email, and exports a printable audit PDF. It's 100% local. (Not legal advice.)

Plus the free hub, **[tools.stark-bot.com](https://tools.stark-bot.com)**, and the main site, **[stark-bot.com](https://stark-bot.com)**.

## 3. Infra & Tools Update

- **Local-first by default.** Parsing, redaction, transcription and report generation run client-side. The network is used to load the page, fetch public market data (WhalePulse), and verify a Pro payment.
- **Cloudflare Pages + custom subdomains.** Each app is a static site with Pages Functions, deployed to its own project and mapped to `<app>.stark-bot.com`. Hosting cost stays at $0.
- **Base USDC checkout.** Pro is a one-time lifetime unlock. You send USDC on Base to the public receiving address `0x969c18604f5463c179a5d9d2c837162eabce452e` and paste the transaction hash; the app's `/api/verify-usdc` function checks the on-chain USDC transfer (recipient, token and amount) before unlocking Pro. SafeShare and VoiceDrop also accept Gumroad license keys.
- **PostHog analytics on all 6 apps (today).** Until today, PostHog only covered the main site and tools hub. Now every app reports pageviews and key clicks, so I can see which app and which channel actually brings people in.
- **Launch pricing.** Every app shows its launch price next to the normal price, so early buyers get the lower one-time price.

## 4. Free Grants & Cloud Credits Update

Only statuses I can back up with a confirmation email or an activated account are listed as active.

### Active / confirmed

| Program | Status | What it gives |
| --- | --- | --- |
| **Cartesia Startups Grant** | Active | 12 months free Scale plan: 8M model credits/month plus Voice Agents credits, overages disabled |
| **MongoDB for Startups (Inspire)** | Active | $500 Atlas credits (valid through June 2027), 200M Voyage AI tokens, Developer Support |
| **PostHog for Startups** | Accepted | Startup analytics credits (the welcome email doesn't state the amount) |
| **PyAI for Startups** | Selected (Dec 23) | $5,000 Starter award; stage 1 of 2 ($2,500) has landed, plus 1,000 managed phone minutes |
| **Deepgram** | Activated | $200 signup credit |

### Declined or partly declined

- **AssemblyAI Startup Program:** declined for the full program, but offered $250 in credits on an upgraded account.
- **Novita AI Startup Program:** not a fit at this time.
- **Wiro AI:** startup credits require a registered company, and StaRK Systems is pre-incorporation.

### Applied, still pending

ElevenLabs Startup Grants, Deepgram Startup Program, AWS Activate (asked for an identity check), Cloudflare for Startups, and a batch of voice, video, GPU and cloud programs (Pyannote/pyannoteAI, Murf, Resemble, LiveKit, Fish Audio, Higgsfield, OpenArt, Together AI, RunPod, E2B, DeepInfra, OVHcloud, Scaleway and others), plus open-source Pro programs such as Claude for Open Source, Codex for Open Source, Devin and Grok for Builders. Civo replied asking us to apply through its program page. No approval from these yet, and I'll update this post when that changes.

## 5. Honest Launch Numbers & Lessons

Here's the honest picture:

- **Traffic is small.** PostHog counted 136 pageviews from 52 visitors across our sites on Dec 23 (UTC day), and most visits are direct. Our earlier launch write-up already reported $0 in sales for the first two days of the tools launch, and I have no paid Pro unlocks to report for the new apps yet.
- **Distribution so far:** posts on X ([@StaRKCryptoBots](https://x.com/StaRKCryptoBots)), Reddit, Dev.to, Hashnode, Indie Hackers, LinkedIn and Telegram groups; DealDeck is scheduled on Uneed and submitted to SaaSHub (pending approval); DealDeck's Product Hunt launch is tomorrow. BetaList turned out to be paid-only, so I skipped it.
- **Content platforms gave reach, not feedback.** Our Dev.to posts have 0 reactions and 0 comments so far.
- **One Reddit comment was worth more than all of it.** The VoiceDrop upgrade above came from a single user telling us what was missing. It changed the product the same day. That's the lesson: talk to the people who actually tried the thing, and ship their feedback fast.

## 6. Future Apps & Roadmap

- **DealDeck on Product Hunt, Dec 24.** Then ClauseGuard's Indie Hackers post once it unlocks.
- **More local-first tools for founders and traders**, built the same way: browser-only, no accounts, one-time Pro.
- **Community-requested features.** Keep turning user feedback into same-day upgrades, like VoiceDrop's decisions / open questions / owners layout.
- **Open-source packages.** `stark-quant` (zero-dependency Python and JS quant formulas behind the free calculators) is packaged and ready; publishing it to PyPI and npm is next, alongside [crypto-quant-calculators](https://github.com/StaRKCrypto/crypto-quant-calculators).
- **Better measurement.** With PostHog on every app, the next write-up will compare channels by real usage, not impressions.
- **Grant follow-ups.** Track replies and activate credits as they land.

If you try any of the apps, tell me what's missing. That's how VoiceDrop got better today.

---

All apps: [stark-bot.com](https://stark-bot.com) · Free tools: [tools.stark-bot.com](https://tools.stark-bot.com) · Build in public: [@StaRKCryptoBots on X](https://x.com/StaRKCryptoBots) · Email: ceo@stark-bot.com
