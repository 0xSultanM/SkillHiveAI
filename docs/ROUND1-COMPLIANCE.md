# Round 1 Compliance Checklist — Aethermind 2026

Source: *Aethermind 2026 Official Rulebook* (Sections 3.0, 4.0, 5.3, 7.x).

## 1. Submission deliverables (deadline: December 5, 2026)

| # | Required public link | Format | Status |
|---|---|---|---|
| 1 | Lean Canvas / Pitch Deck | Google Drive PDF · ≤ 7 pages · “anyone with link can view” | ☐ to produce |
| 2 | Video pitch | YouTube public/unlisted · ≤ 3 min · follows the 3.3 time plan | ☐ to produce |
| 3 | Code repository | Public GitHub · created on/after Nov 25 · static frontend + docs only | ✅ this repo |
| 4 | Deployed frontend mockup | Public Vercel URL | ☐ deploy from `main` |

## 2. Code-rule compliance (Section 5.3)

| Rule | How this repository complies |
|---|---|
| Repository created on/after **Nov 25, 2026** | `SkillHiveAI` was created after that date (verify in repo settings) |
| Only static frontend + documentation before **Dec 11, 12:00 PM** | Next.js `output: "export"` produces static HTML/CSS/JS; no API routes, no server actions |
| No backend / database / API integration / AI/ML implementation | Zero server code, zero `fetch` to product APIs, zero model calls; all behaviour is client-side fixtures |
| No old project or pre-written product code | New codebase and identity; the repository does not include or link to the team's previous prototype |
| Public + open-source license | MIT (`LICENSE`) |
| AI/third-party tool disclosure | `README.md` §8 |

**Verification commands a judge can run:**

```bash
grep -R "fetch(" app components lib        # no product API calls
ls app/api 2>/dev/null                     # no API routes (absent)
npm run build && ls out                    # static HTML/CSS/JS only
```

## 3. Round 1 judging alignment (100%)

| Criterion | Weight | Where it is addressed |
|---|---|---|
| Problem statement & solution fit | 30% | Home hero + problem narrative; Bangladesh-specific personas; final "Know your fit" loop |
| Market research & target audience | 25% | Pitch deck (to produce) + Home personas; FitHive dataset examples |
| Business model & scalability | 20% | Pitch deck (to produce); product surface leaves room for university/employer B2B model |
| Technical feasibility & frontend mockup | 15% | This deployed frontend: complete core flow, 6 pages, responsive, light/dark, accessible |
| UN SDG alignment | 10% | SDG 4.4 primary; `docs/SDG-IMPACT.md`; Privacy page; Home SDG band |

## 4. Non-code requirements

- [x] Team registration complete — 3 members (Sultan Mahmud Prince · Hadiul Alam Hredoy · Md Sirajul Islam)
- [ ] No member changes after Top 50 announcement (Dec 9)
- [ ] At least 2 members physically present on Demo Day (Dec 21)
- [ ] Pitch deck ≤ 7 pages, PDF, Drive link public
- [ ] Video ≤ 3:00, time plan respected (0:00–0:30 intro, 0:30–2:25 how it works/tech, 2:25–2:45 SDG, 2:45–3:00 future)
- [ ] All four links tested in an **incognito window**
- [ ] Any fully AI-generated image/video is labelled; AI coding tools listed in README

## 5. Build-window readiness (Dec 11–20)

- Keep this repository as the single source for the frontend.
- Add the API adapter (`lib/api.ts` live mode) only after **Dec 11, 12:00 PM**.
- Backend, database, and AI code are written **only inside the build window**, with commits on at least
  8 of 10 days from each coding member's own GitHub account.
- Demo Day code freeze: **Dec 21, 2:00 PM** — no commits after.

## 6. Known gaps to close before submission

1. Produce the 7-slide deck and the 3-minute video.
2. Deploy `main` to Vercel and disable Deployment Protection.
3. Verify the four links from a clean browser session.
4. Add the team names and GitHub handles to the deck’s Team slide (names are already in the README).