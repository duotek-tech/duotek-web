# Duotek Main Website — GEO & AEO (Generative Engine & Answer Engine Optimization) Audit

**Audit Date:** December 16, 2026  
**Target Website:** `https://duotek.ae/`  
**Scope:** AI crawler access, SSR/static HTML content visibility, entity authority & consistency, structured Q&A/FAQ quality, factual grounding, and `llms.txt` assessment.

---

## 1. Current GEO / AEO Posture

### 1.1 Strengths Observed in Exported Output (`out/`)
- **Server/Static HTML Content Availability:** 100% of marketing copy, service specifications, FAQs, company credentials, addresses, and navigation links exist natively in pre-rendered static HTML (`out/**/*.html`) — **zero client-side JS hydration required for crawlers or LLM fetchers to extract complete copy**.
- **AI Crawler Accessibility (`https://duotek.ae/robots.txt`):** `User-Agent: *` `Allow: /` permits search and AI retrieval crawlers cleanly without blanket disallows (`200 OK` live).
- **Factually Restrained Copy:** Published service descriptions, insight articles (`content/insights.ts`), and `llms.txt` avoid fabricated certifications, unverified partner tiers, or fake case studies, explicitly stating when vendor partnerships or SLA windows depend on an agreed written scope.
- **High-Quality Reference Architecture on Recent Guides:** The two newer guides (`benefits-of-3cx-ip-pbx-for-dubai-businesses` and `choosing-a-3cx-implementation-partner-in-dubai`) include ISO dates (`2026-12-15`), authoritative citations (`3cx.com` technical manuals, UAE `tdra.gov.ae` regulatory FAQs), clear scannable headings, and 5 explicit `FAQPage` Q&As.

### 1.2 `llms.txt` Honest Assessment
- `https://duotek.ae/llms.txt` serves cleanly (`200 OK`, `3,819` bytes, structured Markdown).
- **Important Caveat:** `llms.txt` is an emerging convention, **not** an official Google Search or OpenAI/Perplexity ranking factor; keeping it clean does not substitute for structured HTML headings, semantic schema markup, or authoritative external citations. Currently `llms.txt` lists only the 9 primary navigation pages (omitting direct URLs to the 11 service detail pages and 5 technical insight guides).

---

## 2. GEO & AEO Issues Register

### GEO-01 — Entity Relationship Fragmentation Between `Duotek Group` and `Duotek Software` + Missing `FAQPage` / `WebSite` Signals Across Key Pages
- **Category:** Entity Authority / Knowledge Graph Consistency
- **Severity:** **High**
- **Status:** Verified (JSON-LD & live comparison with `software.duotek.ae`)
- **Current behaviour:**
  1. `software.duotek.ae` defines `@id: "https://software.duotek.ae/#organization"` (`name: "Duotek Software"`, `legalName: "DUOTEK Information Technologies LLC"`) and explicitly frames itself as `"Digital product and software engineering division of Duotek Group in Dubai, UAE"`.
  2. By contrast, `duotek.ae` (`app/layout.tsx` lines 27–43) emits an `Organization` + `LocalBusiness` object **without an `@id`**, **without `subOrganization`** linking to `https://software.duotek.ae/#organization`, and **without `openingHoursSpecification`** (mon–sat working hours appear on `llms.txt` and legacy markup, yet are absent from `Organization` JSON-LD!).
  3. On `/about/`, `/services/`, `/industries/`, and `/software/`, there are zero structured Q&A blocks (`FAQPage` exists only on `/`, `/it-services/`, `/elv-services/`, individual 11 service pages, and 2 of 5 insight articles).
  4. `public/llms.txt` omits direct Markdown links to the 11 dedicated service pages (`/it-services/*`, `/elv-services/*`) and the 5 published insight articles.
- **Expected behaviour:** A cohesive, verifiable Knowledge Graph node `@id: "https://duotek.ae/#organization"` declaring `legalName`, `alternateName`, verified `sameAs`, explicit `openingHoursSpecification`, `makesOffer` / practice links, and `subOrganization` pointing to `Duotek Software` (`https://software.duotek.ae/#organization`), alongside factual entity coverage in HTML and `llms.txt`.
- **Supporting evidence:** `app/layout.tsx:27-43`, live `software.duotek.ae` schema comparison (`task-643`), `public/llms.txt`, `app/services/page.tsx`, `app/industries/page.tsx`.
- **Affected URLs and files:** `app/layout.tsx`, `app/page.tsx`, `app/about/page.tsx`, `app/services/page.tsx`, `public/llms.txt` / `llms.txt`.
- **Recommended solution:** Add stable `@id` (`https://duotek.ae/#organization`), `WebSite` schema, `openingHoursSpecification`, and `subOrganization` link to `Duotek Software` in `app/layout.tsx` (without touching `software.duotek.ae`), fix `"in Dubai in Dubai"` naming in `SEO-01`, and expand `llms.txt` cleanly with direct links to all 11 service pages and 5 insights.
- **Potential SEO or business impact:** Helps AI answer engines and Google's entity understanding cleanly disambiguate **DUOTEK Information Technologies LLC** across its IT/ELV core (`duotek.ae`) and software division (`software.duotek.ae`) without hallucinating overlap or duplicate attribution.
- **Implementation risk:** Low.
- **Verification method:** Validate exported JSON-LD graph relationships via Schema.org Validator and inspect rendered `llms.txt`.

---

### GEO-02 — Thin Authority Depth, Missing Citations & Broken Schema Metadata on 3 Early Insight Guides
- **Category:** Answer Engine Optimization (AEO) / Content Grounding
- **Severity:** **Medium**
- **Status:** Verified (code & exported HTML review)
- **Current behaviour:** While the two 3CX articles in `content/insights.ts` provide deep 6–7 min technical coverage, `faqs`, `publishedAt`/`modifiedAt`, `relatedLinks`, and authoritative vendor/regulatory citations (`3cx.com`, `tdra.gov.ae`), the first three articles (`cat6-vs-cat6a-structured-cabling`, `it-amc-scope-for-dubai-businesses`, `planning-a-maintainable-network-rack`) have only ~200–250 words across 3 short sections, zero FAQs, zero authoritative citations (e.g., TIA-568 / ISO/IEC 11801 cabling criteria), zero `relatedLinks` back to Duotek service pages, `"image": "https://duotek.aeundefined"` (`SEO-02`), and a mismatched hardcoded telephony CTA (`Planning a business telephony project?`).
- **Expected behaviour:** All 5 editorial guides meet consistent AEO depth standards: concise direct-answer summaries (`40–60` words), structured comparison/criteria tables or bullet checklists, 4–5 realistic B2B buyer FAQs, valid `Article` schema dates & imagery, topic-matched internal service links, and credible industry standard references where factual.
- **Supporting evidence:** `content/insights.ts:12-47` vs `49-125`; `app/insights/[slug]/page.tsx:20-21`.
- **Affected URLs and files:**
  - `https://duotek.ae/insights/cat6-vs-cat6a-structured-cabling/`
  - `https://duotek.ae/insights/it-amc-scope-for-dubai-businesses/`
  - `https://duotek.ae/insights/planning-a-maintainable-network-rack/`
  - `content/insights.ts`, `app/insights/[slug]/page.tsx`.
- **Recommended solution:** Upgrade the 3 earlier guides to match the structural rigor of the 3CX guides (`publishedAt`, `modifiedAt`, `image`, topic-accurate `ctaTitle`, 4+ factual buyer `faqs`, `relatedLinks` pointing to `/elv-services/structured-cabling/`, `/it-services/it-amc/`, `/elv-services/network-racks/`, and verifiable industry specification citations).
- **Potential SEO or business impact:** Increases citation-worthiness for Dubai B2B infrastructure queries in AI Overviews and LLM search assistants (`"Cat6 vs Cat6A Dubai office"`, `"what should a Dubai IT AMC cover"`).
- **Implementation risk:** Low.
- **Verification method:** Inspect rendered HTML word count, schema validity, FAQs, and internal links for all 5 `/insights/*` routes.

---

## 3. Summary Checklist (Manual & Live Verification)
- **Verified:** Static HTML content availability on all 28 URLs; `robots.txt` open (`Allow: /`); `llms.txt` `200 OK`; consistent legal entity text (`DUOTEK Information Technologies LLC` / `Duotek Group` / Deira Dubai address / `+971 50 504 9838`).
- **Manual checks:** Verify `www.3cx.com` citations in a standard desktop browser (`HTTP 403` returned to Python automated fetch due to Cloudflare bot mitigation); evaluate non-branded AI/answer inclusion manually across target Dubai queries after remediation.
