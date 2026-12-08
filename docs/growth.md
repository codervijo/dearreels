# Growth Log — dearreels.com

> **What this file is for:** an honest, append-only log of growth experiments
> on this site — what was tried, what was measured, what happened. The data
> source is GSC; this file narrates *why*. Future-you (or future-Claude)
> reads this when deciding what to try next, both on this site and on
> related sister sites.

## How to use this (workflow — re-read this when you forget)

**Add an entry whenever you do something growth-relevant.** That includes:
shipping new content, structural SEO changes (sitemap, schema, redirects,
internal linking), tech changes that affect crawl/indexing, marketing
pushes, backlink campaigns. *Not* every code commit — just things you'd
want to point at when GSC numbers move (or fail to).

**Each entry is a hypothesis you can be wrong about.** Commit to a
measurable KPI and an observation window before acting — otherwise "did
this work?" is just a feeling.

### Lifecycle of one entry

1. **Day of action** — append a new dated H2 with `Status: active`, the
   hypothesis, the KPI you'll watch, current baseline numbers, what you
   did, and the date to review (default: today + 28 days, matching GSC's
   reporting window).
2. **Review day** — pull current GSC numbers, compute delta vs baseline.
   Fill in **Result** and **Learning**. Set **Status** to `shipped` (worked,
   keep going), `failed` (didn't pay off, abandon), or extend the review
   another window if results are ambiguous.
3. **Never rewrite older entries.** Wrong hypotheses are the most valuable
   data — they tell you what NOT to repeat on the next site. Append, don't
   edit.

### Where to get the numbers

```bash
cd ~/work/projects/sites/portfolio && make run ARGS="gsc sync"
```

Then read the row for `dearreels.com`. Or pull from
https://search.google.com/search-console directly.

### Format

```
## YYYY-MM-DD — <one-line hypothesis or action>
- **Status:** active | testing | shipped | failed | abandoned
- **Hypothesis:** <what you're betting will work — only on initial / new-bet entries>
- **KPI:** <what GSC metric / query / page>
- **Baseline:** <numbers at start>
- **Action:** <what was done; 1-2 lines>
- **Result:** <numbers after window; "TBD — review YYYY-MM-DD" until then>
- **Learning:** <why it worked / didn't; what to try next; "TBD" until reviewed>
```

---

## 2026-06-01 — DearReels grows primarily through SEO-driven organic acquisition,…
- **Status:** active
- **Hypothesis:** DearReels grows primarily through SEO-driven organic acquisition, gift-mode purchases around culturally significant moments (Mother's Day, Father's Day, Diwali, milestone parent birthdays), and family expansion within paying households (siblings adding their own family circles at lower marginal pricing). Word-of-mouth compounds through the year-end archive reveal moment — when a finished family book arrives at a sibling gathering, the other siblings ask how to start one for their own family. The NRI diaspora is large enough (10M+ globally, concentrated in 6-8 high-income countries) that capturing a fraction of one percent represents a real business. Crucially, this is a slow-growth, high-retention category — not a viral consumer app — and the business shape rewards patience, depth of cultural fit, and refusing to dilute the connection framing in pursuit of broader audiences too early.
- **KPI:** any GSC traffic — clicks, impressions, indexed-page count
- **Baseline:** 0 clicks / 0 impressions (just deployed)
- **Action:** project scaffolded via `portfolio new bootstrap`; first deploy pending. After deploy: verify in GSC as `sc-domain:dearreels.com` and submit the sitemap.
- **Result:** Reviewed late, on 2026-10-30. GSC over 28 days: 22 impressions, 1 click, 4.5% CTR, average position 5.4. Homepage indexed. Sitemap submitted, 1 URL. Source: `portfolio project seo`.
- **Learning:** The site is indexed and gets a few impressions, but it's a single page, so there's no content surface to test the SEO thesis yet. Window extended; the test needs content pages first (see the 2026-10-30 entry).

## 2026-10-30 — Technical-SEO hygiene (soft-404s, meta tags) removes crawl noise
- **Status:** shipped
- **Hypothesis:** Unknown URLs returned the homepage with HTTP 200 (`single-page-application` fallback). Fixing that and the incomplete meta tags (description over 160 chars, no `meta robots`, no `og:image`, canonical ≠ JSON-LD URL) avoids soft-404 / duplicate signals and improves link previews. On a 1-page site the traffic effect is expected to be ~nil; this is hygiene, not growth.
- **KPI:** GSC Pages report shows no "Soft 404" entries; homepage still indexed; impressions not lower than baseline.
- **Baseline:** 22 impressions / 1 click / 4.5% CTR / avg position 5.4 (28 days to 2026-10-30); 1 indexed URL.
- **Action:** `v0.C`. `not_found_handling: "404-page"` plus a noindex `src/pages/404.astro`; head-tag fixes in `index.astro`; SEO regression tests. Deployed 2026-10-30 (`782a7d7`); verified live that `/zzz-nope` returns 404.
- **Result:** Reviewed 2026-12-08 (GSC API, 28 days 2026-10-30 → 11-26). URL Inspection: `/zzz-nope` is "URL is unknown to Google" (not a soft 404), and all 9 sitemap URLs inspected are "Submitted and indexed", PASS. The Pages report (where soft-404 counts appear) isn't exposed by the API, so a zero soft-404 count is inferred from this, not read off the report. Homepage: 18 impressions / 1 click, avg position 3.8, vs 22 / 1 / 5.4 in the baseline window; site total 99 impressions (baseline 22).
- **Learning:** Hygiene held: no soft-404 signal and every page indexed within days. The homepage's 22 → 18 dip is within noise at these volumes; the site as a whole went up 4.5×. Expected ~nil traffic effect, and that's what happened. Keep the 404 handling (now a `docs/CLAUDE.md` convention).

## 2026-10-30 — v1.B: first content surface (8 pages) earns impressions beyond the homepage
- **Status:** shipped
- **Hypothesis:** Low-difficulty informational "questions to ask your mom / dad / grandparents / parents / aging parents" pages (Serpstat KD 2–21), plus a Storyworth-alternative page (KD 4, buyer intent) and a cornerstone essay, will get indexed and earn impressions within one 28-day window. That is the first real test of the SEO thesis in the 2026-06-01 entry.
- **KPI:** indexed URLs (target: all 8 new pages); GSC impressions on non-homepage URLs; queries containing "questions to ask"; any clicks to `/guides/storyworth-alternative/`.
- **Baseline:** 1 indexed URL; 22 impressions / 1 click in 28 days, all on the homepage (2026-10-30).
- **Action:** `v1.B`. Built 8 pages per `docs/seo-plan.md`, with internal links from the landing nav/footer. Deployed 2026-10-30 (`782a7d7`); live sitemap lists 9 URLs. IndexNow pinged for the 8 new URLs on 2026-10-30. Still to do: request indexing of the hub in GSC.
- **Result:** Reviewed 2026-12-08 (GSC API, 28 days 2026-10-30 → 11-26 vs 28 days to 10-29). Indexed: all 8 new pages plus the homepage, "Submitted and indexed" (target met; question pages crawled 2026-11-03). Impressions 22 → 99 (4.5×), clicks 1 → 2, avg position 5.3 → 56.7 (the drop is the new pages entering low, not the homepage falling). 81 of 99 impressions went to non-homepage URLs: aging-parents 51 (pos 61), mom 13 (pos 79, 1 click), storyworth-alternative 8 (pos 76, 0 clicks), parents 8 (pos 88), grandparents 1. Dad page and essay: none. Query mix: "questions to ask" queries dominate; "before they die" variants (parents, dad, grandparents, dying parent) are the largest cluster, mostly served by the aging-parents page at positions 44–92. Weekly impressions peaked at 59 in ISO week 46, then fell to 5–16 a week. The latest 28 days (to 12-05) total 98 impressions, 2 clicks, position 54.5: no growth after the first spike.
- **Learning:** Indexing a new low-authority site's content pages was quick (days, not weeks), unlike fleet sites stuck at "discovered": clean 404s, trailing-slash canonicals, and IndexNow at launch may have helped (not isolated). Getting indexed isn't ranking: pages sit on pages 5–10, so impressions stay ~100/28d. The biggest signal was unplanned: Google tested the aging-parents page for "before they die" queries, which led straight to v1.D's dedicated page. Storyworth-alternative earned impressions but no clicks at position ~76. That's not a verdict on buyer intent. Next step was depth over count (v1.D–F, deployed 2026-12-08); judge that in its own entry.

## 2026-12-08 — "Before they die" page: softened heading lands better with readers, while the title tag keeps it ranking
- **Status:** testing
- **Hypothesis:** The operator finds "before they die" too harsh and at odds with the "connection, not preservation" framing. `/questions/to-ask-your-parents-before-they-die/` keeps the phrase only in the URL and title tag, where it is needed to rank (~1,100 US searches/mo across variants, KD 2–6; softer phrasings have ~no volume). The visible heading, description and link text say "while there's time." If this works, the page earns clicks without readers bouncing off the tone.
- **KPI:** (1) Search: impressions and position for "before they die" / "dying parent" queries on this URL; CTR versus the other question pages at similar positions (a low CTR suggests the title reads as too grim in the SERP). (2) Readers: GA4 average engagement time and engaged-session rate on this page versus the mom/dad pages; clicks from it to `/#signup`. (3) Any reader or family feedback about tone (email, signup notes).
- **Baseline:** Page not live yet. Before v1.D, "before they die" variants earned ≈40 impressions on the aging-parents and grandparents pages at positions ~44–98, with 0 clicks (GSC, Sep 1 – Dec 7).
- **Action:** `v1.D`. New page; H1 "Questions to ask your parents while there's time"; title tag "Questions to Ask Your Parents Before They Die"; all internal links use the softer wording (operator decision 2026-12-08, `docs/seo-plan.md` § v1.D plan).
- **Result:** TBD — review 28 days after v1.D deploys (deploy date not set yet).
- **Learning:** TBD. If CTR or engagement lags the other question pages, try a softer title tag next (e.g. "…Before It's Too Late") and compare. That trades some ranking for tone.

## 2026-12-08 — v1.D–F: deeper question pages, gift guides and images move pages off pages 5–10
- **Status:** active
- **Hypothesis:** The v1.B pages are indexed but rank at positions 50–99. Making them the most complete answer for their query (100-question lists, worked examples, no cross-page duplication), adding pages for clusters Google already tested us on ("before they die", Storyworth questions) plus two low-KD gift queries, and giving each page its own image will lift average position and impressions within two 28-day windows.
- **KPI:** site impressions per 28 days; avg position of the 6 v1.B question/guide pages; impressions on the 4 new URLs; Google Images impressions (search type `image`).
- **Baseline:** 98 impressions / 2 clicks / avg position 54.5 (28 days to 2026-12-05). Per page (to 11-26): aging-parents 51 @ 61, mom 13 @ 79, storyworth-alternative 8 @ 76, parents 8 @ 88.
- **Action:** `v1.D`, `v1.E`, `v1.F` deployed 2026-12-08 (`cd45110`); IndexNow pinged for 14 URLs the same day. Still to do: request indexing of the 5 new URLs in GSC (operator).
- **Result:** TBD — review 2027-01-05, extend to 2027-02-02 if ambiguous
- **Learning:** TBD
