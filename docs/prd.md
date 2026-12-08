---
project: dearreels.com
prd_version: 1
project_version: v1.B
status: live
owner: Vijo
last_updated: 2026-12-08
---

# dearreels.com — PRD

## 1. Problem

Adult children living abroad feel the distance from aging parents
widening; weekly calls flatten into logistics. They want a deeper,
regular connection that doesn't feel forced, but have no lightweight way
to create it. (Source: `AI_AGENTS.md` § Summary / ICP.)

## 2. Users

- **Buyer:** adult children aged 30-55 in the US, UK, Canada, the Gulf,
  Australia or Singapore whose parents live in another country. The wedge
  is the eldest NRI daughter (32-48) with parents aged 65+ in India.
- **Participant:** the parent/grandparent, who only uses WhatsApp.
- Audience size: TBD (operator to source). The growth.md hypothesis
  cites an NRI diaspora of 10M+ but doesn't name a source.

## 3. Goals & non-goals

**Goals:** (from `AI_AGENTS.md` § Goals)
- 50 paying families in year one via SEO + NRI community channels, at
  $149/year.
- 300 paying families by end of year two with >60% renewal.

**Non-goals:**
- Positioning as a memoir/"preserve stories before they're lost" service:
  the framing is connection, not preservation.
- *(more — operator to fill)*

## 4. Versions

Two-level versioning convention (canonical: `sites/portfolio/AI_AGENTS.md`):

- `vN` = major capability tier; SemVer-MAJOR semantics.
- `vN.X` = phase letter within a tier; internal slicing.

| Version | Theme | Acceptance |
|---|---|---|
| v0 | scaffold → live landing page | site builds and deploys to Cloudflare, landing page indexed in GSC, technical-SEO baseline clean |
| v1 | SEO content surface | searchers for "questions to ask my mother"-style queries land on genuinely useful pages that lead to the product; sitemap grows past 1 URL; GSC impressions spread across many pages |

## 5. Phases

| Phase | Theme | Features | Status |
|---|---|---|---|
| **v0.A** | scaffolded | `portfolio new bootstrap` ran; standard files written; git initialized | ✅ |
| **v0.B** | Astro landing page live | tanstack-start export ported to Astro (lamill `v15.M` translate); single landing page deployed; sitemap/robots via `@astrojs/sitemap`; IndexNow key tracked; GSC verified + indexed | ✅ |
| **v0.C** | technical-SEO fixes | no soft-404s (`404-page` handling + noindex `404.astro`); meta description ≤160; `meta robots`; `og:image`/`twitter:image`; canonical ↔ JSON-LD URL match; vitest on `node` env + SEO regression tests | ✅ deployed 2026-10-30 |
| **v1.A** | SEO content plan — decisions lock (`docs/seo-plan.md`) | page types + URL structure; first keyword set (from `lamill.toml` `[content]`); page count for v1.B; authoring path (hand-written vs rankmill drafts + operator edit); internal-linking + schema conventions; shared head/SEO component so tests cover every page | ✅ |
| **v1.B** | first content pages | `/questions/` hub + 5 question pages (mom, dad, grandparents, parents, aging parents), `/guides/storyworth-alternative/`, `/essays/staying-close-to-parents-far-away/`; content collections + `[hub]/[slug]` route; shared `SeoHead` + `ContentLayout` (breadcrumbs, Article/BreadcrumbList JSON-LD, CTA, footer link spine); landing nav/footer links + wordmark typo fix; `site.test.js` checks every built page | ✅ deployed 2026-10-30 |
| **v1.C** | privacy page | `/privacy/` following mspproof.com's pattern: website-only (the service is pre-launch), facts derived from the code, a Web3Forms privacy-request form, operator commitments marked `[VERIFY]`, noindex and out of the sitemap until every marker clears (test-enforced); landing + content footers link to it. No terms page (operator decision 2026-10-30; mspproof/drdebug have none). Also includes the signup-form → Web3Forms fix | ✅ deployed 2026-10-30 (`3ff0599`): both `[VERIFY]` markers cleared by the operator (use/no-sale; retention: no database, submissions arrive by email); `/privacy/` live, indexable, in the sitemap, IndexNow pinged. Open: `PUBLIC_WEB3FORMS_KEY` not yet set in Cloudflare Pages, so both live forms show an error instead of submitting (re-verified 2026-12-08 in the live `SignupSection` bundle) |
| **v1.D** | keyword-led expansion: questions + Storyworth | From GSC (Sep 1 – Dec 7: 4 clicks; content pages indexed but at positions 50–99) and Serpstat US data + live SERPs via treg (2026-12-08). Page set and SERP evidence in `docs/seo-plan.md` § v1.D plan. (1) Rework the existing question pages: mom, dad and grandparents to 100 questions, parents expanded; light/funny sections (mom 260, dad 170, parents 170/mo, KD 6–7, which rank as sections of the general pages, not separate pages); grandma/grandpa sections on the grandparents page (grandma 880, KD 2 shares the grandparents SERP); aging-parents page retargeted to the care/practical intent; print stylesheet. (2) New pages: `/questions/to-ask-your-parents-before-they-die/` (320+140+140, KD 3–4; separate SERP from "aging parents"), with "before they die" in the URL and title tag only, H1 and link text "while there's time" (operator, 2026-12-08: the phrase reads too harsh on the page); `/guides/storyworth-questions/` (1,000, KD 15). Storyworth review (1,900, KD 2–3) deferred: the SERP is first-hand reviews, and a second-hand one fails the content-honesty rule | ✅ deployed 2026-12-08 (`cd45110`); IndexNow pinged 2026-12-08 (14 URLs). Open: request GSC indexing for the new URLs |
| **v1.E** | gift-intent pages | Per `docs/seo-plan.md` § v1.E plan (SERPs 2026-12-08): the high-authority results are product roundups (Amazon, Oprah Daily, Good Housekeeping, Wirecutter), so we take the open "gifts that aren't more stuff" angle (time, help, connection, their own stories): gift categories only, no product names, prices or health claims. `/guides/gifts-for-aging-parents/` (gifts for aging parents 2,400 KD 27; gift for elderly parents 2,400 KD 16; best gifts for elderly 1,000 KD 9; gift ideas for aging parents 590 KD 11; one shared SERP) and `/guides/gifts-for-grandparents-who-have-everything/` (1,000, KD 11; separate SERP). `/guides/` hub page added (4 guides); landing footer link. Christmas variants skipped; in place ahead of Mother's Day 2027 | ✅ deployed 2026-12-08 (`cd45110`); IndexNow pinged 2026-12-08 (14 URLs). Open: request GSC indexing for the new URLs |
| **v1.F** | content-page images | One imagemill image per question/guide/essay page (about 12), from a reviewed prompt CSV (`anthropic-skills:site-image-batch`). Each image is shown on its page with alt text and is that page's `og:image` (falls back to `hero-parent.jpg`). Style rule: warm, everyday scenes; no recognisable real people; nothing about illness, hospitals or death (content-tone rule in `docs/CLAUDE.md`). Licence: CC BY 4.0, credit dearreels.com, in the ImageObject JSON-LD. Placed 2026-12-08 (operator) | ✅ deployed 2026-12-08 (`cd45110`); IndexNow pinged 2026-12-08 (14 URLs). Open: request GSC indexing for the new URLs |
| **v1.G** | templated pages at scale | content-collection template for the relationship × theme (× language/community) matrix chosen in v1.A; batch generation + review flow | planned |

## 6. Open questions

- *(append-only log; mark answered with date but never delete)*
- 2026-10-30 — **Signup form loses every lead.** `SignupSection.tsx` writes name/email/about only to the visitor's own `localStorage` (`leads`) and then says "We'll write back personally within a day". Nothing reaches the operator. **Fixed 2026-10-30 (v1.C):** the form posts to Web3Forms like mspproof.com, with the key in `PUBLIC_WEB3FORMS_KEY` (Cloudflare Pages env). If the key is unset, the form shows an error and never fakes success. Regression test: `signup-form.test.js`.
- 2026-10-30 — Where does SEO-surface expansion go? **Answered 2026-10-30:** v1, as "SEO content surface" (v1.A plan → v1.B first pages → v1.C templated scale). Renumbered 2026-10-30: legal pages inserted as v1.C, templated scale is now v1.D. Renumbered 2026-12-08: templated scale is now v1.F (see the 2026-12-08 entry), then v1.G when content-page images took v1.F (2026-12-08).
- 2026-10-30 — v1.A decisions to lock: (a) URL structure (`/questions/…`, `/guides/…`, flat?); (b) which keywords seed v1.B; (c) v1.B page count; (d) authoring path — hand-written vs rankmill drafts + operator edit; (e) does the landing-page copy shift from "captures stories" to the connection framing first?
  - **Partly answered 2026-10-30** (details: `docs/seo-plan.md`): (a) topic hubs `/questions/`, `/guides/`, `/essays/`; (b) chosen from real search data (Serpstat + SE Ranking via treg); (d) Claude drafts in-repo, operator reviews the diff. **Fully answered 2026-10-30:** (c) 8 pages approved; "before they die" is a secondary term under an aging-parents H1; (e) typo fix only, the hero rewrite is the operator's.
- 2026-12-08 — How to grow toward 10k impressions/month? **Answered 2026-12-08:** keyword-led expansion replaces the old v1.D slot. v1.D = rework existing question pages + new question/Storyworth pages; v1.E = gift-intent pages; templated matrix moved to v1.F. Basis: GSC shows the content pages indexed but on page 5–10, and Google already tests them for "before they die" queries; Serpstat difficulty 0 on head terms (e.g. "gifts for mother's day") means unscored, so those were excluded.
