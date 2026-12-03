# Architecture: Madame Luna (a rebuild of AI tarot apps' core features)

Built inside the existing luminanima.com (WordPress + WooCommerce on Hostinger shared hosting).
One custom plugin, `luminanima-luna`, and one app page at `/espiritualidad/` that behaves like an
installable app (PWA). No second server, no second database.

## Stack

| layer | choice | why |
| --- | --- | --- |
| web | WordPress plugin (PHP 8.x) + a small front-end app (TypeScript + Preact, built to one JS file) mounted on `/espiritualidad/` | the site, accounts, shop and legal pages already live here; Preact keeps the bundle small on phones |
| PWA | web manifest + service worker (cache the shell and card images) | "Install the app" from the browser, no store fees; stores later |
| styling | CSS custom properties from `replica/design/tokens.json` | same tokens across the app and the theme |
| database | the WordPress MySQL/MariaDB, 9 custom tables (`schema.sql`) | one database; created with `dbDelta` on activation |
| auth | WordPress accounts; sign up with email + magic link (one-time login link), plus normal password | users already buy in the shop with these accounts; magic link fixes "can't log in / no SMS" complaints. No phone number |
| payments | WooCommerce + WooPayments (EUR/USD, already set up): virtual products for credit packs; subscription via WooPayments' subscription feature or WooCommerce Subscriptions (to check before M3) | money already flows through Woo; no second payment provider |
| AI | Anthropic API, official PHP SDK, key in `wp-config.php` (constant, never in the database or the chat). Claude Haiku 5.5 for the card of the day and ad-unlocked readings, Claude Sonnet 5.5 for paid readings | Haiku ≈ 0.1 ct per reading so an ad covers it; Sonnet gives the better text people pay for |
| ads | Google Ad Manager rewarded ads for web via Google Publisher Tag (`rewardedSlotReady/Granted/Closed`) + server-side verification (SSV) callback. Plan B: AdSense Offerwall (page-level, less control) | the reward is granted only when Google says the ad was seen |
| consent | Google's consent message (AdSense Privacy & messaging) or a TCF-certified banner; Complianz stays for the rest | ads in the EU need consent; to verify Complianz's TCF support before launch |
| email | existing WordPress mail → move to an SMTP provider (Brevo free tier or Hostinger mail) | magic links and receipts must arrive |
| jobs | WP-Cron triggered by a real cron hit from Hostinger's cron panel every 5 min | shared hosting has no workers; real cron makes it reliable |
| hosting | Hostinger, existing plan | nothing new to buy |

**Why not stream the reading live?** On shared hosting with LiteSpeed, keeping a PHP request open and
streaming is fragile. Readings are generated in one request (Haiku answers in a few seconds, Sonnet can
take up to a minute) while the screen shows Madame Luna shuffling and revealing the cards. We can add
streaming later if the host allows it.

**Waiting is not a failure (owner's decision, 2026-12-03).** A slow reading is never refunded. The
waiting screen says from the first second: *"Madame Luna está leyendo tus cartas. Puede tardar hasta
60 segundos; no cierres esta pantalla."* with a calm animation and rotating short texts about the cards
drawn. The generate request runs with `ignore_user_abort(true)` and a 90 s limit, so the reading is
saved even if the phone locks or the tab closes. The app polls `GET /readings/{token}` every 3 s and,
if the user comes back later, the reading is in their history. Only a reading that **cannot be
generated at all** (API error after the automatic retries) gets the credit or ad reward back, because
paid digital content that is never delivered must be refunded under EU consumer law.

## Schema

Tables: 9 (`schema.sql`). Access rules: **data-layer checks**. MySQL has no row-level security, so all
reads and writes go through one class, `Luna_Repo`, whose methods take the current user ID and add
`WHERE user_id = %d` themselves. Tests check that a second user gets nothing back.

Key constraints:

- `luna_daily_cards` primary key `(user_id, local_date)`: one card of the day, no matter how many tabs.
- `luna_credit_ledger` is append-only, with a unique key on `(source, source_ref, reason)`. The same
  order can never add credits twice, and the same failed reading can never be refunded twice.
- `luna_ad_rewards.used_by_reading_id`: an ad reward is spent once, inside a transaction
  (`SELECT ... FOR UPDATE`).
- Cards are drawn **on the server** with `random_int()`, never in the browser, and stored before the
  AI is called. Reloading the page cannot "re-roll" a bad card.

## API (WordPress REST, namespace `luna/v1`)

All routes need a logged-in user except `GET /cards`, `GET /spreads` and the SSV callback. Every write
route checks the WordPress REST nonce.

| method path | does | who | input | output | flow |
| --- | --- | --- | --- | --- | --- |
| GET /cards | 78 cards with our meanings | anyone | — | cards | F06 |
| GET /spreads | active spreads | anyone | — | spreads (+ which are paid) | F02 F03 |
| GET /me | profile, credit balance, plan, free-reading status, streak | user | — | summary | all |
| POST /me | update name, birth date, time zone, reminder | user | fields | profile | F07 |
| POST /daily | draw or return today's card (+ short Haiku text) | user | tz | daily card | F01 |
| POST /readings | create a reading: check unlock, draw cards, save as `drawn` | user | question, topic, spread, unlock (`ad`/`credit`/`subscription`), ad_reward_nonce? | token, cards | F02 F03 |
| POST /readings/{token}/generate | call Claude, save the text; on failure refund the credit | owner | — | reading | F02 F03 |
| GET /readings | history, paginated | user | page | list | F05 |
| GET /readings/{token} | one reading | owner | — | reading + notes | F05 |
| POST /readings/{token}/notes | add or edit a note | owner | body | note | F05 |
| POST /ads/start | create an ad reward with a nonce, check limits | user | — | nonce, ads_required, ad unit path | F02 |
| POST /ads/{nonce}/granted | browser reports `rewardedSlotGranted` | owner | — | ads_granted / ready | F02 |
| GET /ads/ssv | Google's server-side verification callback | Google (signature checked) | query params from Google | 200 | F02 |
| POST /account/delete | delete readings, notes, ledger rows, streak, meta; then the WP user | user | confirm | ok | F04 |
| GET /stats | counts by suit, majors, reversals | user | — | stats | S17 |

Webhooks in: WooCommerce order status hooks (`woocommerce_order_status_completed` → add credits;
`refunded` → remove them), subscription status hooks (active / cancelled / expired).
Webhooks out: none.

Jobs (WP-Cron):

| job | schedule | does |
| --- | --- | --- |
| `luna_retry_stuck` | every 5 min | readings stuck in `generating` > 3 min → generate again (up to 2 more tries); only after the last try fails → `failed` + refund |
| `luna_expire_ads` | hourly | ad rewards older than 1 h and never used → closed |
| `luna_daily_reminder` | hourly | emails "your card of the day is ready" to opted-in users whose local time is 08:00 |
| `luna_sub_sync` | daily | subscriptions past `current_period_end` without renewal → `expired` |

## How the free reading with an ad works (F02)

1. The user writes a question and picks a spread. Screen S09 says, before anything plays:
   *"Mira 1 anuncio corto y recibe tu lectura gratis"* (or "2 anuncios" if we change the setting).
2. `POST /ads/start` checks the limits: 1 free reading per account every 30 days, max 3 attempts
   a day per account and per IP hash. It returns a nonce.
3. The browser asks GPT for a rewarded slot. If none is available (`defineOutOfPageSlot` returns null,
   or `rewardedSlotReady` never fires within 8 s), we show "No hay anuncios ahora" with options:
   try later, buy a reading, or the card of the day. **No AI is called, so it costs nothing.**
4. `rewardedSlotGranted` → `POST /ads/{nonce}/granted`. If `ads_required` is 2, the second ad is
   requested only after the first closes (Google does not allow two at once).
5. When SSV is on, the reading is unlocked only after Google's callback hits `/ads/ssv` with the same
   nonce and the signature checks out. Before SSV is set up, the browser event is accepted, but only
   for logged-in users within the limits above.
6. `POST /readings` with `unlock=ad` spends the reward. `POST /readings/{token}/generate` calls Haiku.

Settings page (WP admin → Madame Luna): ads required (1 or 2), free readings per 30 days, models,
max output tokens, the ad unit path, SSV on/off, and a **margin report**: per day, ad rewards granted,
AI cost of ad readings (from `cost_microcents`) next to the ad revenue you type in from the Ad
Manager report. If revenue per reward drops below the AI cost, switch to 2 ads.

## The AI part

- **System prompt** (the same on every request, so prompt caching applies): who Madame Luna is
  (warm, specific, never fatalistic), the reading structure (each card in its position, then what the
  cards say together about *this* question, then one concrete, kind suggestion), and the rules:
  - Readings are for reflection and entertainment, not predictions of fact.
  - Never tell someone to leave their partner, stop treatment or take a money decision.
  - Health, legal, financial emergencies, self-harm or violence → a gentle refusal and real help
    (Telefonseelsorge 0800 111 0 111 in Germany, 112 in the EU, local lines in other countries).
  - "Is this person safe / good?" → the cards can't judge a real person's safety; talk about the
    user's own feelings and boundaries.
  - No personal data beyond what the user typed in this reading. Never invent facts about them.
- **User message**: the question, the topic, the spread positions and the drawn cards with **our**
  meanings, so the model reads the cards that were really drawn.
- Output limits: ~500 words for Haiku readings, ~900 for Sonnet. Effort `low` on Haiku, `medium` on Sonnet.
- Handle `stop_reason`: `refusal` → status `refused`, the credit or ad reward is returned, the user sees a kind
  message. Error or timeout → `failed`, automatic refund.
- Every reading screen shows: "Lectura generada con inteligencia artificial" (EU AI Act transparency).

## The parts that bite

- **Time zones**: "today" for the card of the day is the user's local date (`luna_tz`, from the
  browser), not the server's. Daylight saving is handled by PHP's `DateTimeZone`.
- **Idempotency**: Woo order hooks can fire more than once. The unique key on the ledger makes the
  second insert fail quietly. The same applies to the refund of a failed reading.
- **Races**: double click on "Generate" → the status moves `drawn → generating` with a conditional
  `UPDATE ... WHERE status='drawn'`; only the request that changed the row calls Claude. Spending a credit and
  spending an ad reward happen in a transaction.
- **Rate limits**: per user and per IP hash on `/readings`, `/ads/start` and `/daily`. Anthropic 429s
  are retried by the SDK (2 retries), then the credit is refunded.
- **Cost control**: monthly spend limit set in the Anthropic Console; the plugin stops free readings
  (not paid ones) if a daily cost cap in settings is reached.
- **Abuse of free readings**: needs a verified email, 1 per 30 days, IP-hash limits, and SSV.
- **Shared-hosting timeouts**: PHP `max_execution_time` must allow ~90 s (check in Hostinger's PHP
  settings; raise it for the plugin's REST routes). SDK timeout 75 s. If the host cuts the request,
  the reading stays `generating` and `luna_retry_stuck` finishes it; the user sees it in history.
- **Caching**: LiteSpeed / page cache must exclude `/espiritualidad/*` and `/wp-json/luna/*`.
- **GDPR**: one-click account deletion removes all Luna rows; the privacy policy lists Anthropic (AI),
  Google (ads) and WooPayments as processors; readings are not used for anything else.
- **Minors**: 18+ confirmation before buying credits; the free reading avoids adult topics in the prompt.
- **Billing honesty** (the #1 complaint): prices shown before paying, no trial that turns into a
  subscription by itself, cancel in one click in S15, refund on failure automatic.
  German law also requires a visible "Verträge hier kündigen" (cancel contracts here) button for subscriptions.

## Build order

1. **Vertical slice**: S02, S04, S05, S06, S07, S08 with **one** spread (3 cards) and unlock `admin`
   (test credits). Tables: cards (22 major arcana first), spreads, readings, credit_ledger. Routes:
   `/cards`, `/spreads`, `/me`, `/readings`, `/readings/{token}/generate`. Proves WP + Claude + the
   screens on a phone.
2. **Must-haves**
   - M1 Daily card: S03, `/daily`, `luna_daily_cards`, streak.
   - M2 Credits: S16, Woo virtual products (packs of 3 / 10 / 25), order hooks → ledger, refunds.
   - M3 Ads: S09, S10, `/ads/*`, `luna_ad_rewards`, GPT with Google's test ad unit, SSV.
   - M4 History and journal: S11, S12, notes.
   - M5 Card library: all 78 cards with our texts, S13, S14.
   - M6 Account: S01, S15, magic link, delete account, 18+ check.
   - M7 Subscription: plan product, status hooks, one-click cancel.
3. **Should-haves**: email reminder for the daily card, follow-up question on a reading, profile with
   birth date and sign, PWA install.
4. **Could-haves**: stats (S17), more spreads, quiz, compatibility reading, deck styles.
5. **Fixes from `/replica-entrepreneur`**, once it has ranked the reviews.

## What I need from you, and when

| when | what | where |
| --- | --- | --- |
| before the slice | an Anthropic API key, set by you in `wp-config.php` (I give you the exact line) or added through the secure credentials form, never pasted in the chat | console.anthropic.com |
| before the slice | a monthly spend limit in the Anthropic Console (e.g. 20 €) | console.anthropic.com |
| before M3 | AdSense account approved, then Google Ad Manager | adsense.google.com |
| before M7 | decide: WooPayments subscriptions or the WooCommerce Subscriptions extension (paid) | WooCommerce |
| before launch | a professional legal review of the new terms (digital content, AI, ads, subscriptions) | — |
