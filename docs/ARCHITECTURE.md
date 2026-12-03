# SkillHive — System Architecture

**Status:** Round 1 — only the static frontend exists in this repository. This document describes the
system that will be built during the official build window (**December 11–20, 2026**) and is included as
documentation, not as shipped backend code.

---

## 1. High-level shape

```
┌─────────────────────────┐        HTTPS / JSON        ┌──────────────────────────┐
│  SkillHive frontend     │  ───────────────────────▶  │  SkillHive API           │
│  Next.js static export  │                            │  FastAPI (Python 3.12)   │
│  Vercel CDN             │  ◀───────────────────────  │  Render / Fly.io         │
└─────────────────────────┘                            └───────────┬──────────────┘
            │                                                      │
            │ localStorage (sh:*)                                  ├──▶ Anthropic API (structured extraction)
            │ notes · progress · history · theme                   ├──▶ Neon Postgres (taxonomy, resources, aggregates)
            └──────────────────────────────────────────────────────┴──▶ Public job pages / GitHub API (read-only)
```

- **Frontend:** this Next.js app. Round 1 ships as a static export; after the build window it keeps the
  same UI and talks to the API through a typed adapter (`lib/api`).
- **API:** FastAPI, stateless request handling for personal data. A short-lived in-memory job cache may
  hold the request payload for a single response only.
- **Database:** PostgreSQL (Neon free tier) for **public** data only — skill taxonomy, aliases,
  prerequisite graph, vetted resources, anonymous aggregate counters. **No resumes, no notes, no personal
  identifiers.**
- **Local storage:** history, progress, notes, goals and theme stay in the browser.

## 2. API contract (planned)

| Method | Route | Body | Returns |
|---|---|---|---|
| `POST` | `/v1/resume/extract` | multipart `file` or `{text}` | `{skills:[{slug, name, level, evidence}], education, years_experience}` |
| `POST` | `/v1/job/extract` | `{text}` | `{title, company, required:[…], preferred:[…], seniority, domain}` |
| `POST` | `/v1/job/fetch` | `{url}` | `{title, company, text}` — blocked for login walls / private hosts |
| `POST` | `/v1/analyze` | `{job, profile, hours_per_week, include_preferred}` | `{score, subscores, verdict, evidence:[…], gaps:[…], quick_wins:[…], roadmap:{id, phases:[…]}}` |
| `POST` | `/v1/github/analyze` | `{username}` | `{skills:[{slug, level, repos}]}` (public repos only) |
| `POST` | `/v1/reader` | `{url}` | `{title, blocks:[…]}` for the in-app reader |
| `POST` | `/v1/roadmap/pdf` | roadmap JSON | `application/pdf` |
| `POST` | `/v1/path/plan` | `{goal, profile, constraints}` | ranked roles + gaps + roadmap proposal |
| `GET` | `/health` | — | `{ok:true, version}` |

## 3. Scoring (deterministic, explainable)

```
score = 100 × ( 0.55 × must_have_coverage
              + 0.15 × nice_to_have_coverage
              + 0.15 × experience_fit
              + 0.15 × education_fit )
```

- Skill level: `min(100, candidate_level / required_level × 100)`, capped per skill.
- Candidate evidence: resume claims, public GitHub cross-check (dependency manifests + repo topics),
  and explicit user edits on the review screen.
- Gap severity = required level − evidenced level; quick wins rank by gap size ÷ estimated effort.
- **The LLM never decides the score.** It extracts structure, normalizes jargon and writes explanations;
  the arithmetic and ordering are deterministic and testable.

## 4. Roadmap planner

1. Normalize gaps to taxonomy skills (aliases → canonical slug).
2. Expand with prerequisites (`prerequisite_of` graph) so nothing is scheduled before its foundation.
3. Topologically order; group into 4 phases; within a level, must-have before nice-to-have.
4. Time-box steps using the user's weekly hours and per-step effort estimates.
5. Attach vetted resources (video/article/project) from the resource cache; fall back to honest search
   links rather than invented URLs.
6. Roadmap identity = hash(role + company + sorted skill slugs) → stable `rm_<hash>` for de-duplication.

## 5. Performance targets

| Path | Target |
|---|---|
| Taxonomy-only analysis (no LLM needed) | ≤ 600 ms |
| LLM-assisted extraction + analysis (cached taxonomy) | p50 ≤ 2.5 s |
| Roadmap generation | ≤ 400 ms after analysis |
| PDF export | ≤ 1.5 s |

Techniques: single structured LLM call per document, strict prompt/schema, parallel GitHub fetch,
taxonomy in memory at start-up, request timeouts with a deterministic heuristic fallback.

## 6. Privacy & security controls

- Resume text: in memory only; PII redaction (emails, phones, links) before any LLM call.
- No personal data in Postgres; logs contain request IDs and timings only.
- SSRF-safe outbound fetcher (public IPs only, redirect validation, size and content-type limits).
- Per-IP rate limits; file size/type validation; no execution of uploaded content.
- Secrets live in server environment variables — never in this repository.

## 7. Out of scope

- Training custom ML models (cost/time trap; no labelled dataset).
- RAG / vector databases in v1 (taxonomy lookup is deterministic; LLM handles language, not retrieval).
- Private GitHub access, user accounts, storing resumes server-side.

## 8. Frontend ↔ API seam

`lib/api.ts` exposes the same nine functions the UI needs today. Round 1 uses
`lib/api.mock.ts` (bundled fixtures). In the build window, only the adapter is swapped:

```ts
// lib/api.ts
export const api = process.env.NEXT_PUBLIC_API_MODE === "live"
  ? liveApi            // fetch to NEXT_PUBLIC_API_URL
  : mockApi;           // Round 1 fixtures
```

This keeps all UI components unchanged during backend integration and makes the git history show a clean
frontend-first, backend-in-build-window progression.