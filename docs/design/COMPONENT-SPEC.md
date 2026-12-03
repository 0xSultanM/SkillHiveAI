# SkillHive — Component Specification

**Version:** 1.0.0 · Round 1 static mockup
**Companions:** `tokens.json`, `tokens.scss`, `DESIGN-RATIONALE.md`, `prototypes/`
**Rule:** every visual value comes from a token. No hardcoded hex/px in components.

---

## 0. Global foundations

| Token group | Source | Notes |
|---|---|---|
| Color | `tokens.json → theme.light / theme.dark` | Semantic names only (`surface`, `ink`, `muted`, `primary`…). Raw palette (`honey`, `teal`, `slate`) is for illustration only. |
| Type | Sora (display) + Inter (body) | Scale: hero / h1 / h2 / h3 / h4 / lg / base / sm / xs / caption. |
| Space | 4-px base, 8-px rhythm | `--s1 … --s13`. |
| Radius | 6 / 8 / 12 / 16 / 24 / 32 / pill | Cards `--r-lg`, panels `--r-xl`, inputs `--r-sm`. |
| Motion | 120 / 200 / 320 ms | Ease `cubic-bezier(.2,.7,.3,1)`; spring for playful affordances. Respect `prefers-reduced-motion`. |
| Focus | `--focus-ring` | 3 px amber ring on every interactive element. |
| Touch | ≥ 44 × 44 px | Buttons 44/52; mobile nav links 46; FAB 52. |

**Layout:** max content width `1180px`; narrow `820px`; page gutter `20px`; fixed nav height `68px`.
**Breakpoints:** 360 (mobile) / 640 / 768 (tablet) / 1024 / 1280 / 1440 (desktop).
**Theme:** `html[data-theme="light|dark"]`; persists in `localStorage["sh:theme"]`; dark declared before paint in the app build.

---

## 1. Chrome

### Navbar (`header.nav`)
- **Layout:** full-width fixed bar, 68 px, blurred backdrop (`--header-blur`), 1 px bottom border.
- **Contents:** brand (hex mark + wordmark), links (Home, FitHive, StudyHive, PathHive, History, Privacy), theme toggle, primary CTA, mobile menu button.
- **States:** default · scrolled (same background, stronger border — no layout shift) · mobile open (links panel slides under the bar) · current page (`aria-current="page"` → amber-soft pill).
- **A11y:** `<nav aria-label="Main">`, `aria-expanded` on the menu button, 46 px link targets on mobile, skip-link first in DOM.

### Footer (`footer.footer`)
- 4-column grid (brand + 3 link groups) → 2 columns ≤ 880 px → 1 column ≤ 520 px.
- Trust row: AI assistance disclosure, prototype label, SDG 4.4 line.
- Team block shows member count only in the prototype (names added after registration lock).

### Theme toggle
- 40 px circular button, sun/moon icon pair (CSS-controlled, no JS icon swap).
- 200 ms spring rotation on hover; `aria-label="Toggle dark mode"`.

---

## 2. Actions

### Buttons (`.btn`)
| Variant | Use | Tokens |
|---|---|---|
| `btn-primary` | single main action per view | honey gradient, `primary-ink` text, `--glow` |
| `btn-secondary` | parallel actions | `surface` + `border-strong` |
| `btn-ghost` | low emphasis / cancel | transparent |
| `btn-soft` | in-card emphasis | `primary-soft` |
| `btn-danger` | destructive | `danger-soft` / `danger` |

Sizes: sm 36 px · md 44 px · lg 52 px. States: default, hover (−1 px), active (press), focus-visible (ring), disabled (50% + no transform), loading (spinner + label).
Rule: maximum **one** primary button per card/section.

### Floating action (`.fab`)
- Bottom-right 32 px inset; "Note" with pencil icon; 52 px pill; used only on StudyHive.
- Must never overlap the demo state bar (opposite corner).

### Filter group (`.filter`)
- Pill buttons; `aria-pressed` expresses selection; includes count badge where useful.
- Used on FitHive roadmap (difficulty) and History (status).
- Filtering hides non-matching `.step-row[data-difficulty]` — no re-flow animation (items simply disappear).

---

## 3. Inputs

### Field (`.field`)
`label` (12–13 px, 600) → control → hint (12 px, muted). Errors replace the hint, in `danger`, with `aria-invalid` and an icon (not color alone).

### Tabs (`.tabs` / `[data-tabs]`)
- Container pill with inner buttons; selected = `surface` + shadow, `aria-selected`.
- Panels use `hidden`; keyboard: Left/Right cycle (implemented in React with Radix Tabs in the app).

### Toggle (`.toggle`)
- 42 × 24 track, 18 px thumb, amber when on; label is part of the hit area.
- Used for "nice-to-have skills" and "hide completed".

### Dropzone (`.dropzone`)
- 190 px min-height, dashed `border-strong`, centered icon + strong + hint + Browse button.
- States: idle → hover (amber border + tint) → dragover (lift) → file selected (dropzone hides, `.file-chip` + status line) → parsing (`spinner`) → error (`status-line err`).
- Prototype: file input hidden; selecting a file shows name/size and the "parsed in memory" status. No upload occurs.

### Stepper (`.stepper`)
- 3 steps: Capture → Review → Fit result. Numbers in 26 px circles; `active` amber, `done` success; connectors flex to fill.

---

## 4. Data display

### KPI / stat card (`.stat-card`)
Icon (34 px) top-right, label, 1.6 rem display value, caption. Grid: 4 → 2 ≤ 960 px → 2 ≤ 520 px.

### Score card + ring (`.score-card`, `.ring`)
- 170 px ring, 13 px stroke, track `ring-track`, gradient stroke `#honey-300 → primary → honey-600`.
- Fill animates 1.4 s from 0 to the value on load (one-time); reduced-motion shows final state.
- Center: 2.6 rem number + `%` small + uppercase label.
- Right: verdict pill, role title, meta line, four sub-scores with 5 px mini-bars.
- Responsive: ≤ 960 px ring first, meta below; ≤ 520 px ring 140 px.

### Skill bar (`.bar-row`)
Grid `name | track | value`. Track 9 px, fill amber gradient, requirement marker = 2 px ink line at the required level. Value reads `78 / 100`; required marker also has a text equivalent in the row's `title` (app build).
States: below / at / above requirement (fill color stays amber; success pill appears when above).

### Roadmap phase (`.phase` `<details>`)
- Summary: 38 px number circle, title + timeline, completion fraction.
- Open: number circle turns amber; body separated by 1 px border.
- Contains `.step-row` items: 22 px check, title + resource subtitle, difficulty chip.
- Completed rows: 65% opacity, strikethrough title, amber check.
- "Hide completed" toggle hides `.step-row.done`.

### Heatmap (`.heat`)
- 52 columns × 7 cells, 13 px cells, 3 px gaps, 3 px radius; levels 0–4 from `honey-100 → honey-700` (dark: `#1B2942 → honey-300`).
- Hover tooltip via `title`; legend "Less → More"; horizontally scrollable ≤ 768 px.
- Deterministic demo data; production data comes from `sh:activity` seconds/day.

### Chat (`.chat-card`, `.msg`)
- Header with avatar + online dot + demo badge; body scrolls; quick chips above input.
- Bubbles: bot = surface + border, tail bottom-left; user = ink fill (light) / honey fill (dark), tail bottom-right; max-width 86%.
- Typing indicator = 3 dots, 1.1 s loop.
- Role cards inside bot bubbles: icon, title, one-line rationale, fit %, "Roadmap" action.
- Input: pill field + 44 px circular send button. `aria-live="polite"` on the body.

### History card (`.hist-card`)
Title + company, conic-gradient score ring (54 px), meta row, progress bar, 3 actions (Open primary, Export secondary, Delete danger). Hover lift.

### Empty state (`.empty-state`)
86 px hexagon icon, title, one-sentence guidance, 1–2 actions. Used on History, StudyHive (no roadmap), FitHive result (no analysis).

---

## 5. Overlays

### Drawer (`.drawer`)
- Right side, 420 px max, full height, 320 ms slide; backdrop 48% ink blur.
- Header (title + close), scrollable body, footer action. ESC + backdrop click close; focus trap in app build.
- Used for StudyHive notes (save note primary in footer).

### Modal (`.modal`)
- Centered, 440 px max, 24 px padding, spring entrance; used for "Edit daily goal".
- Fields: video minutes + reading minutes; footer: Reset (ghost) / Cancel / Save (primary).

### Toast (`.toast`)
- Bottom center, ink pill, check icon, 2.6 s auto-dismiss; used after save/export/goal updates.
- Single instance; screen-reader announcement via `role="status"` in app build.

### Demo bar (`.demo-bar`) — prototype only
- Bottom-left compact panel; state buttons + theme handled in navbar. Key `D` cycles states.
- Excluded from the production build.

---

## 6. Component ↔ data states matrix

| View | Skeleton / loading | Empty | Error | Success |
|---|---|---|---|---|
| FitHive result | spinner + "extracting" copy | "No analysis yet" + CTA | inline error + retry (app build) | score card + roadmap |
| Skill bars | shimmer rows (app build) | "No skills found — add manually" | parse error banner | bars + evidence callout |
| Roadmap | phase skeletons | "No gaps — you're ready" | resource fetch fallback links | 4 phases + filters |
| StudyHive | heatmap skeleton | "No roadmap open" | storage-unavailable banner | stats + steps + notes |
| PathHive | typing indicator | suggested prompts | "advisor unavailable — retry" | scripted answer + role cards |
| History | card skeletons | "Your hive is empty" | import error | saved cards |
| Privacy | n/a | n/a | n/a | static |

---

## 7. Naming parity with the app build

Tailwind v4 `@theme` should mirror token names so Figma-skill output maps 1:1:

```css
@theme {
  --color-hive-amber-500: #F59E0B;
  --color-primary: #D97706;      /* light */
  --color-surface: #FFFFFF;
  --color-ink: #141A26;
  --radius-card: 16px;
  --font-display: "Sora", sans-serif;
}
[data-theme="dark"] { --color-primary: #FBBF24; --color-surface: #111A2C; /* … */ }
```

Components map to React names in `src/components/`:
`Navbar, Footer, Button, Chip, FilterGroup, Tabs, Toggle, Dropzone, FileChip, Stepper, StatCard, ScoreRing, SkillBar, PhaseAccordion, StepRow, Heatmap, GoalCard, NoteDrawer, GoalModal, ChatBubble, RoleCard, HistoryCard, EmptyState, Toast, DemoBar(dev-only)`.