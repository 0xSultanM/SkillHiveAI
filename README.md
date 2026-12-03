# SkillHive

**Know your fit. Close the gap. Get hired.**

SkillHive turns a resume, a public GitHub profile and a real job post into an **explainable job-fit score**, then builds a free, phase-by-phase **learning roadmap** with progress tracking and an AI career advisor.

Built for Bangladesh's graduates · **Education (Edtech)** · **SDG Target 4.4** — relevant skills for employment, decent jobs and entrepreneurship.

> **Status:** frontend prototype. Analysis, roadmap generation and chat responses currently use bundled demo data.

**Live demo:** https://skillhive-ai.vercel.app

---

## Overview

Graduates often know which jobs exist, but not which ones they are close to, what is missing, or what to study next. SkillHive closes that feedback loop:

- **FitHive** — upload a resume or connect a public GitHub profile, add a job (link, paste or screenshot), and review extracted skills.
- **Fit result** — an explainable 0–100 score with skill-by-skill evidence, ranked quick wins and a prerequisite-ordered roadmap.
- **StudyHive** — daily goals, streaks, a study heatmap, phased steps and per-topic notes.
- **PathHive** — a career advisor that compares roles, plans switches and turns a decision into a roadmap.
- **History** — saved roadmaps with search, JSON import/export and duplicate protection.
- **Privacy** — no account, in-memory document handling, PII redaction before AI steps, and browser-only history.

The fit score is deterministic and auditable; AI powers structured extraction, normalization and explanations in the product. Roadmaps follow a skill taxonomy with a real prerequisite graph — not free-form prompting.

## Tech stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4 with a custom design-token system
- Lucide icons · Sora + Inter via `next/font`
- Static export (`output: "export"`) — plain HTML/CSS/JS, no server runtime
- Client-side persistence via `localStorage` (`sh:*` keys)

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build      # generates ./out
```

Requires Node.js 20.9 or newer.

## Team

| Role | Name |
|---|---|
| Team Leader | Sultan Mahmud Prince |
| Member | Hadiul Alam Hredoy |
| Member | Md Sirajul Islam |

## AI and third-party tools

This disclosure lists the AI tools, external services and open-source software used to build the project.

### AI models

| Purpose | Model | Access |
|---|---|---|
| Planning, architecture, UX copy, documentation and review | **Qwen 3.8 Flash** | Qwen Cloud API (Token Plan subscription) |
| Frontend code generation, refactoring and debugging | **DeepSeek V4.1 Flash 1017** | Qwen Cloud API (Token Plan subscription) |

AI assistants were used as planning, pair-programming and review tools. All AI-assisted output was reviewed, tested and accepted by the team.

The design system and reference prototypes were produced with the local Figma skill methodology in OpenCode — no Figma MCP server or Figma Make calls were made.

No AI-generated images, audio or video are included. All visuals are CSS/SVG.

### Open-source software and services

- Next.js, React, TypeScript, Tailwind CSS, Lucide — open-source libraries
- Sora and Inter — Google Fonts (SIL Open Font License), self-hosted through `next/font`
- Vercel — static hosting platform

No external product API is called at runtime.

## License

MIT © 2026 SkillHive — see [LICENSE](LICENSE).