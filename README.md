# SkillHive

**Know your fit. Close the gap. Get hired.**

SkillHive turns a resume, a public GitHub profile and a real job post into an **explainable job-fit score**, then builds a free, phase-by-phase **learning roadmap** with progress tracking and an AI career advisor.

Built for **Aethermind 2026 — National Innovation Challenge** (BRAC University Computer Club) under the **Education (Edtech)** category.
**Primary SDG target: 4.4** — relevant skills for employment, decent jobs and entrepreneurship.

> **Round 1 submission — static frontend only**
> This repository contains the Round 1 frontend mockup and documentation only: **no backend, no database, no API integration and no AI/ML implementation**.
> This is intentional and follows Section 5.3 of the official rulebook (backend, database and AI code may only be written after **December 11, 2026, 12:00 PM**).
> All analysis, roadmap generation and chat behaviour in this prototype is simulated client-side with bundled demo data.

---

## Team

| Role | Name |
|---|---|
| **Team Leader** | Sultan Mahmud Prince |
| **Member** | Hadiul Alam Hredoy |
| **Member** | Md Sirajul Islam |

Team size: **3 undergraduate students** (within the 2–4 member limit).

---

## 1. The problem

Bangladesh graduates a very large number of students every year, but university curricula often reward
memorisation over the practical skills employers hire for. Students receive little feedback on:

- which jobs they are **actually close to**,
- **what exactly is missing**, and
- **what to study next** — in what order, for how long, and using which free resources.

As a result, many graduates apply broadly, repeat the same rejections, and cannot tell whether they are
one month or one year away from being hireable.

## 2. The solution

SkillHive answers three questions in under a minute:

1. **Where do I stand for this role?**
   An explainable 0–100 fit score with skill-by-skill evidence — required vs. evidenced level.
2. **What exactly is missing?**
   Gap severity and ranked *quick wins* (the smallest changes that move the score most).
3. **What do I do next?**
   A prerequisite-ordered, time-boxed roadmap with free videos, articles and projects — plus streak
   tracking (StudyHive) and career-direction planning (PathHive).

The product also includes a **privacy-first model**: no account, no server-side resume storage, PII
redaction before AI steps, and history stored only in the user's browser.

**Not a basic AI wrapper.** The fit score is deterministic and auditable; AI is used for structured
extraction, normalization and explanations. Roadmaps are generated from a skill taxonomy with a real
prerequisite graph, not from free-form prompting. See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

---

## 3. What is in the Round 1 prototype

Six connected pages, responsive, with light and dark themes:

| Route | Page | What it demonstrates |
|---|---|---|
| `/` | Home | Problem, how it works, the toolkit, personas, FAQ, SDG 4.4 |
| `/fit/` | FitHive | Resume/GitHub profile + job link, paste or screenshot; editable extracted skills |
| `/fit/result/` | Fit result | Animated fit ring, evidence bars, quick wins, 4-phase roadmap, save/export/print |
| `/study/` | StudyHive | Streaks, daily goals, heatmap, phased steps, per-topic notes |
| `/path/` | PathHive | Career advisor chat: ranked roles, switch planning, roadmap generation |
| `/history/` | History | Saved roadmaps, search, JSON import/export, delete confirmation |
| `/privacy/` | Privacy | Data-flow model, AI disclosure, privacy FAQ |

**Simulated in this mockup (no network calls):** resume parsing, job fetching, fit scoring, roadmap
generation and PathHive replies. **Real client-side features:** notes, goals, completed steps, saved
history and theme — persisted in `localStorage` under the `sh:` prefix.

### Design system

- **Hive palette:** honey amber primary (`#D97706` light / `#FBBF24` dark), warm ivory surfaces, deep
  slate ink, teal accent
- **Type:** Sora (display) + Inter (body)
- **Motif:** hexagon / honeycomb
- **Accessibility:** WCAG 2.1 AA verified (17/17 colour pairs), 44 px touch targets, visible focus rings,
  reduced-motion support

Reference design documentation and the original prototypes are in
[`docs/design/`](docs/design/).

---

## 4. Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4 + custom design-token/component layer |
| Icons & type | Lucide icons · Sora + Inter via `next/font` |
| Build | **Static export** (`output: "export"`) → plain HTML/CSS/JS |
| Hosting | Vercel (static deployment, no serverless functions) |

No `fetch()` to product APIs exists in the codebase, and there is no `app/api` directory. The only
runtime network requests are the self-hosted font assets.

---

## 5. Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build (static export):

```bash
npm run build      # generates ./out
npx serve out      # or: python3 -m http.server 8000 --directory out
```

Requirements: Node.js ≥ 20.9.

## 6. Deploy to Vercel

1. Import this repository in Vercel (**Add New → Project**).
2. Framework preset: **Next.js** (auto-detected). Keep build settings at their defaults.
3. No environment variables are required.
4. Deploy.
5. Optional: set **`NEXT_PUBLIC_SITE_URL`** to the production URL (canonical + social-preview metadata).
6. **Settings → Deployment Protection → disable** so the submission link is publicly accessible.

---

## 7. Repository structure

```
app/                     # Pages (/, /fit, /fit/result, /study, /path, /history, /privacy)
components/              # Navigation, footer, FitHive, StudyHive, PathHive, History, UI
lib/                     # Fixtures, localStorage helpers, toast
docs/
  ARCHITECTURE.md        # Planned system (built during Dec 11–20 window)
  SDG-IMPACT.md          # SDG 4.4 mapping and metrics
  ROUND1-COMPLIANCE.md   # Rulebook checklist and evidence
  design/                # Tokens, component spec, rationale, reference prototypes
README.md
LICENSE                  # MIT
```

---

## 8. AI tools and third-party disclosure

This section is provided in accordance with **Section 7.2 of the Aethermind 2026 rulebook**.

### AI models used

| Purpose | Model | Access |
|---|---|---|
| Planning, architecture, UX copy, documentation and review | **Qwen 3.8 Flash** | Qwen Cloud API (Token Plan subscription) |
| Frontend code generation, refactoring and debugging | **DeepSeek V4.1 Flash 1017** | Qwen Cloud API (Token Plan subscription) |

### How AI was used

- AI assistants were used as **pair-programming, planning and review tools**, inside OpenCode.
- The design system and reference prototypes were produced with the **local Figma skill methodology**
  loaded in OpenCode. **No Figma MCP server or Figma Make calls were made.**
- All AI-assisted output was **reviewed, tested and accepted by the team** before inclusion.
- No AI-generated images, audio or video are included in this repository. All visuals are CSS/SVG.

### Open-source and third-party tools

- **Next.js**, **React**, **TypeScript**, **Tailwind CSS**, **Lucide** — open-source libraries
- **Sora** and **Inter** — Google Fonts (SIL Open Font License), self-hosted through `next/font`
- **Vercel** — static hosting platform
- No external product API is called at runtime in this submission.

### Code ownership

All code in this repository is written for this competition and is released under the **MIT License**
(see [`LICENSE`](LICENSE)). The team retains 100% ownership of the product and code.

---

## 9. Round 1 rules compliance

| Rulebook requirement | How this repository complies |
|---|---|
| Public GitHub repository created on/after **Nov 25, 2026** | Created for this submission after that date |
| Only static frontend mockup + documentation before **Dec 11, 12:00 PM** | Static Next.js export; no API routes, server actions or backend code |
| No backend logic, database schemas, API integrations or AI/ML before the build window | None present; all product behaviour is client-side fixtures |
| No old project / pre-built product code | New codebase and new identity; no prior product code or repository is included |
| Public + open-source license | **MIT** |
| AI and third-party tool disclosure | Section 8 above |
| Specific SDG target with proof | **Target 4.4**; mapping and metrics in [`docs/SDG-IMPACT.md`](docs/SDG-IMPACT.md) |

Verification a judge can run:

```bash
grep -R "fetch(" app components lib   # no product API calls
ls app/api 2>/dev/null                # no API routes (absent)
npm run build && ls out               # static HTML/CSS/JS only
```

---

## 10. Privacy and data

SkillHive is designed privacy-first: no accounts, no server-side user data, no ad tracking.

- Production resumes are intended to be parsed **in memory** and discarded.
- Contact details are redacted before any AI processing.
- Saved roadmaps, notes, goals and theme live in **your browser's localStorage** (`sh:*`).
- Clearing site data removes everything; JSON export is the portable backup.
- Public GitHub data only — no private repositories, no stored tokens.

Full details: [Privacy page](app/privacy/page.tsx) and [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

---

## 11. Submission links

| Deliverable | Link |
|---|---|
| Code repository | https://github.com/0xSultanM/SkillHiveAI |
| Live frontend mockup | _to be added after Vercel deployment_ |
| Pitch deck (PDF) | _to be added_ |
| Video pitch (YouTube) | _to be added_ |

The three additional links will be finalized before the Round 1 submission deadline
(**December 5, 2026**).

---

## 12. License

MIT © 2026 SkillHive — see [LICENSE](LICENSE).