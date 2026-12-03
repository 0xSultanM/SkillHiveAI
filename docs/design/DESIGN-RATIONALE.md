# SkillHive — Design Rationale & Audit

**Method:** Figma skill methodology applied locally — **0 Figma MCP calls** (same approach as the MediPath design session that replaced Figma Make).
**Artifacts:** `tokens.json` · `tokens.scss` · `prototypes/assets/tokens.css` · `prototypes/assets/hive.css` · `prototypes/` (6 pages + gallery) · `COMPONENT-SPEC.md`.

---

## 1. Brand direction

| Decision | Rationale |
|---|---|
| **Name:** SkillHive | "Hive" = collective intelligence + swarm discipline. Hive/collective labour maps directly to peer mentoring ("student-to-student mentoring" is named in the rulebook's Edtech category). |
| **Palette:** honey amber `#D97706` (light) / `#FBBF24` (dark), warm ivory backgrounds, deep slate ink, teal `#0F766E` supporting accent | Warm, optimistic education brand; amber reads as "honey/energy" without the generic edtech blue. Teal adds a "trust/data" counterweight. Deliberately distinct from SkillMesh's indigo/violet identity. |
| **Typography:** Sora (display) + Inter (body) | Sora's geometric, slightly technical forms suit "AI career intelligence"; Inter keeps long-form copy and dense data tables legible at 13–15 px. Free on Google Fonts, identical availability in Figma and code. |
| **Motif:** hexagon / honeycomb | Appears in the logo mark, hero hub, tool icons, empty states, and the SDG narrative ("cells of the hive" = students). One motif, many scales — a design-system decision, not decoration. |
| **Voice:** plain, evidence-first, no hype | Copy promises traceable scores and free resources; it does not claim guaranteed jobs. Matches the rulebook's "working product, real problem" emphasis and the privacy model. |

## 2. Skill-principle → decision mapping

| Figma-skill principle | Where it was applied |
|---|---|
| **Variables / tokens before screens** | `tokens.json` defines palette, semantic light/dark themes, type ramp, spacing, radii, shadows, motion. All CSS consumes `var(--…)`; no component contains a raw hex. |
| **Auto-layout thinking** | Every repeated unit is a stack with explicit gap/padding scale (cards 24/32, grids 16/20, lists 8–14). Flex/grid replaces absolute positioning everywhere. |
| **Components & variants** | 20+ component specs in `COMPONENT-SPEC.md` with explicit state matrices (loading/empty/error/success). Buttons have 5 semantic variants × 3 sizes; chat has bot/user; steps have todo/done; heatmap 5 levels. |
| **Naming conventions** | Token names (`hive/amber-500`, `surface-2`, `ring-track`) and component names (`ScoreRing`, `PhaseAccordion`, `NoteDrawer`) are mirrored between CSS, docs, and the planned React build. |
| **Accessibility** | 4.5:1+ body contrast verified programmatically (§3), 44 px targets, visible focus ring, semantic landmarks, skip-link, `aria-pressed`/`aria-selected`/`aria-live`, no color-only signals (difficulty chips include labels, errors include icons), reduced-motion support. |
| **Responsive frames** | All six pages reviewed at 360 / 768 / 1440. Breakpoints collapse grids, convert the nav to a menu, make the heatmap scrollable, and stack chat + side panels. |
| **Design-system thinking** | One token source feeds three surfaces: Figma-style tokens → CSS variables → Tailwind `@theme` in the app build (naming parity documented). |

## 3. WCAG 2.1 AA audit (computed, not estimated)

| Pair | Ratio | Result |
|---|---|---|
| Light · ink `#141A26` on bg `#FAF9F6` | 16.55:1 | ✅ AA/AAA |
| Light · ink on surface `#FFFFFF` | 17.42:1 | ✅ AAA |
| Light · ink-2 `#3E4A5C` on surface | 8.98:1 | ✅ AAA |
| Light · muted `#5F6A7A` on surface | 5.48:1 | ✅ AA |
| Light · muted on bg-soft `#F4F2EC` | 4.90:1 | ✅ AA |
| Light · primary-strong `#B45309` on primary-soft `#FEF3C7` | 4.51:1 | ✅ AA |
| Light · primary-ink `#1A1204` on primary `#D97706` | 5.82:1 | ✅ AA |
| Light · success `#15803D` on success-soft `#DCFCE7` | 4.57:1 | ✅ AA |
| Light · danger `#B91C1C` on danger-soft `#FEE2E2` | 5.30:1 | ✅ AA |
| Dark · ink `#F3F6FB` on surface `#111A2C` | 16.05:1 | ✅ AAA |
| Dark · ink-2 `#C3CBD9` on surface | 10.65:1 | ✅ AAA |
| Dark · muted `#8D9AB0` on surface | 6.11:1 | ✅ AA |
| Dark · primary `#FBBF24` on surface | 10.41:1 | ✅ AAA |
| Dark · primary-ink on primary | 11.11:1 | ✅ AAA |
| Dark · success `#4ADE80` on surface | 9.98:1 | ✅ AAA |
| Dark · danger `#F87171` on surface | 6.28:1 | ✅ AA |
| Dark · accent `#2DD4BF` on surface | 9.34:1 | ✅ AAA |

**Fix applied during audit:** light `muted` was initially `#6B7686` → only 4.11:1 on `--bg-soft`. Changed to `#5F6A7A` (4.90:1) across JSON/SCSS/CSS. This is the value of token-first design: one change, three surfaces stay in sync.

UI-component contrast (borders, focus ring) ≥ 3:1: focus ring uses amber at 35% alpha on the surrounding surface — in the app build the ring will use solid `primary` for stricter verification.

## 4. Responsive audit

| Page | 360 px | 768 px | 1440 px |
|---|---|---|---|
| Home | nav → menu; hero stacks (visual first); 1-col steps/tools/personas; stats 2×2 | 2-col tools/steps; persona 1-col; FAQ full width | 2-col hero; 4-col steps; 3-col tools; 4-col stats |
| FitHive capture | single column; tabs full width; demo personas stack | 2 panels stack; inputs full width | 2 panels side-by-side; review card spans |
| FitHive result | ring 140 px; bars wrap (track on its own row); rail below | 1-col; rail below; filters wrap | 1.7/0.9 grid; sticky rail; 4 phases |
| StudyHive | stats 2×2; heatmap scroll; steps full width | stats 2×2; 1-col with side cards below | 2-col main + sticky rail; drawer 420 px |
| PathHive | chat 70 vh; side panel below; quick chips wrap | 1-col; chat 70 vh | chat 1.55fr + side 0.85fr |
| History | 1-col cards | 2-col cards; toolbar wraps | 3-col cards; toolbar inline |
| Privacy | 1-col pillars; flow 1-col | 2-col pillars; flow 2-col | 3-col pillars; 4-step flow |

## 5. Interaction & state coverage

- **State switchers:** FitHive result (Loading / Result / Empty), StudyHive (Active / No roadmap), History (Saved / Empty), PathHive (Restart chat). Press `D` to cycle.
- **Live interactions in the prototype:** file-chip simulation, demo persona skill extraction, job "fetch" status, skill removal, step completion + hide-completed, goal editing (persists `sh:goals`), notes CRUD (persists `sh:notes`), roadmap switcher, export JSON/toast, chat flows with typing + role-card → StudyHive navigation, history delete.
- **No network calls:** fonts are the only remote requests (Google Fonts); the app build will self-host. All "AI" behaviour is scripted fixtures — Round 1 compliant.

## 6. Batch self-check (per Figma-skill protocol)

```
[360/768/1440 present] ✅
[4 data states present] ✅ (documented per view in COMPONENT-SPEC §6; implemented for FitHive result, StudyHive, History; scripted for PathHive)
[AA contrast] ✅ (17/17 pairs, 1 token fixed)
[token-only styling] ✅ (no raw hex in page files; tokens.css holds palette)
[no hardcoded roles/labels] ✅ (routes/features named, team names omitted until registration lock)
[NO Figma MCP calls made] ✅ (0 use_figma / API calls)
```

## 7. Open questions for review

1. Honey-dominant vs. **teal-dominant** hero balance — current hero is amber-led; teal appears in success/secondary data moments. Keep?
2. Difficulty chips use success/warning/danger fills. Acceptable, or should they be neutral with colored dots only?
3. Homepage persona quotes are clearly fictional composites ("Rafid/Nusrat/Tanvir"). Keep as personas, or replace with "Designed for" blocks to avoid any implied testimonials?
4. FitHive result density: is the 4-phase accordion too long for the video demo? Could default to phase 1 expanded + others collapsed (already the case).
5. Should the StudyHive note drawer be a right drawer (current) or a bottom sheet on mobile? Recommended: bottom sheet ≤ 640 px in the app build.