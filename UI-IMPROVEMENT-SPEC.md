# UI Improvement Design Contract — unsaid

## Source

Following the `frontend-ui-engineering` skill from `agent-skills-main`. This contract defines what to improve, why, and how success is measured before any implementation.

## Existing design system (reference — not a template)

The project already has a coherent design system in `src/styles.css`:

- **Type**: `Newsreader` (serif, thoughts/headings) + `Hanken Grotesk` (sans, interface)
- **Color**: dark/light themes; sea-glass accent (`--accent: #7fcdbf`) on cool slate; semantic tokens (`--bg`, `--surface`, `--line`, `--control`, `--text`, `--soft`, `--muted`, `--danger`)
- **Spacing**: 4px scale (`--s1` .25rem … `--s8` 4rem)
- **Radii**: 6px controls, 12px dialogs
- **Responsive**: mobile-first, breakpoints at 56rem and 30rem
- **Accessibility**: `aria-*` labels, `aria-pressed`, `sr-only`, `:focus-visible`, dialog focus trap + Escape + focus restore

This is already close to production quality. The improvement work below tightens consistency, component architecture, and interaction polish — it does **not** introduce new colors, gradients, rounded-everything, or the "AI aesthetic" the skill warns against.

## Screens and their design contract

### 1. Explore feed (home) — `src/main.jsx` feed section

**Job**: Let a visitor browse anonymous thoughts, filter by space/category, search, sort, react, save, and write their own.

**Primary action**: Open a thought to read it; write a new thought via the composer.

**Required states**: loading (skeletons), empty ("No thoughts match" / "Nothing saved yet"), error (FeedStatus), cooldown/toast notifications.

**Responsive rules**: sidebar collapses to a drawer on mobile; searchbox takes full width below 30rem; feed cards are full-width single column on mobile, max 40rem centered on desktop.

**Patterns to reject**: purple/indigo accents, oversized equal padding, stock card grids, lorem-ipsum copy, shadow-heavy cards.

**Improvement opportunity**: The feed's inline components (`PostCard`, `PostMeta`, `Reactions`, `OwnerActions`) are defined inside `App` in `main.jsx`. Extract them into colocated components under `src/components/feed/` per the skill's file-structure rule, keeping data fetching in the container and presentation in pure presentational components.

### 2. Thought detail — `src/main.jsx` `PostDetail`

**Job**: Read one thought fully, see its reactions and replies, save/share/report/edit/delete it.

**Primary action**: Read the thought; add a reply.

**Required states**: loading ("Loading thought…"), not found (empty), error alert, owner-only actions (edit/delete), reply composer (via `CommentSection`).

**Responsive rules**: single column; back button prominent; text clamps from 1.5rem to 2rem.

**Patterns to reject**: heading level skips (the `h1.sr-only` is fine but verify hierarchy), color-only state indicators.

**Improvement opportunity**: Extract `PostDetail` into `src/components/detail/`. Ensure the `h1` page title (currently only `sr-only`) has a visible heading for the detail view, respecting the type hierarchy (h1 = page title).

### 3. Composer dialog — `src/main.jsx` `Composer`

**Job**: Write or edit a thought anonymously.

**Primary action**: Publish the thought.

**Required states**: busy ("Publishing…"), too-short validation, character counter, cooldown toast, focus trap + Escape + focus restore.

**Responsive rules**: dialog max-width 38rem, padded backdrop, scrolls on overflow.

**Patterns to reject**: inline styles, arbitrary pixel values, missing field labels.

**Improvement opportunity**: Extract into `src/components/composer/`. The dialog already has good focus management; keep it, just relocate.

### 4. Letters — `src/features/letters/LettersPage.jsx`

Already well-structured using shared UI (`Dialog`, `ReactionBar`, `CommentToggle`, `Tabs`, `FeedStatus`, `LoadMore`). No major changes needed; verify consistency with extracted feed components.

### 5. Journal — `src/features/journal/JournalPage.jsx`

Already well-structured. Mood chips, search, export, notice details. No major changes needed.

### 6. Account (Dashboard, Settings, Security, Activity) — `src/features/account/`

Phase 4 additions using same tokens. Verify tile grid, form fields, and notices match the design system. No major changes needed.

## Verification checklist (from the skill)

- [ ] Component renders without console errors
- [ ] All interactive elements are keyboard accessible (Tab through the page)
- [ ] Screen reader can convey the page's content and structure
- [ ] Responsive: works at 320px, 768px, 1024px, 1440px
- [ ] Loading, empty, error, success, and permission states handled when applicable
- [ ] Follows the project's design system (spacing, colors, typography)
- [ ] No accessibility warnings in dev tools or axe-core (if available)

## What will NOT change

- No new color palette or accent color
- No new fonts
- No removal of existing features
- No framework or dependency additions solely for UI
