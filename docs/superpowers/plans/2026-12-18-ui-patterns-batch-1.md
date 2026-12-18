# UI Patterns, batch 1 (Empty states and Tables and lists) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add two new UI pattern pages, Empty states and Tables and lists, built only from existing Breu components and registered like the six existing patterns.

**Architecture:** Each pattern is one page component under `src/pages/UIPatterns/<Name>/` made of `DocsPage`, `DocsSection`/`DocsSubsection`, `DocsExample`, `ShowcaseItem`/`DoDont`, `DocsTable` and live Breu components, exactly like `SavingPage.tsx` and `LoadingPage.tsx`. Registration touches `router.tsx`, `navigation.ts` and the overview card list.

**Tech Stack:** React 19, TypeScript, Sass (`@use 'breu'`), react-router, Storybook page stories.

**Spec:** `docs/superpowers/specs/2026-12-18-ui-patterns-improvement-design.md`

## Global Constraints

- Only existing components and DS tokens (`--color-*`; palette amber, blue, green, neutral, red, teal, violet). No hex, no invented tokens, no shadows or gradients.
- No px (16px = 1rem); use `var(--line-width)` for 1px lines. Sizes `xs|sm|md|lg|xl` only.
- Content in English, composition-style APIs, examples domain-neutral (finance and other domains; no GitHub, no job-tracker wording).
- List-like components that take children must receive `<>…</>` safely (use `flattenChildren` from `src/utils/children.ts` if a new one is needed; none is planned).
- Do not run `npm run build`, do not start `npm run dev` or any server (the user's server is on :5173), do not commit or push unless the user asks.
- Charts stay in the products: no chart examples.
- Do not publish the plan or spec as artifacts; they stay as local files.

## Review Focus

- Mobile (390px): wide Table examples must not cause horizontal overflow of the page (Table has `responsive` cards under 40rem).
- Blankslate inside `Table.Empty` and inside a Card/dialog must keep correct heading levels (`Blankslate.Heading as="h3"` where the page already has an h2).
- Page works in light and dark themes with no hard-coded colors.
- Sort/selection examples must be keyboard operable and announce state (aria-sort, selected count).
- The pattern pages must not produce React key or console warnings (examples with lists use stable keys).

---

### Task 1: Empty states pattern page

**Files:**
- Create: `src/pages/UIPatterns/EmptyStates/EmptyStatesPage.tsx`
- Create: `src/pages/UIPatterns/EmptyStates/EmptyStatesPage.stories.tsx`
- Create (only if layout needs it): `src/pages/UIPatterns/EmptyStates/EmptyStatesPage.scss`
- Modify: `src/routes/router.tsx` (import + route `/patterns/empty-states`, next to the other `/patterns/*` routes)
- Modify: `src/routes/navigation.ts` (item `{ label: 'Empty states', to: '/patterns/empty-states' }` in UI Patterns, alphabetical, after Data Visualization)
- Modify: `src/pages/UIPatterns/Overview/UIPatternsPage.tsx` (entry `{ slug: 'empty-states', title: 'Empty states', summary: ... }` in `patterns`, alphabetical)

**Interfaces:**
- Consumes: `Blankslate` (`Visual`, `Heading as`, `Description`, `PrimaryAction`, `SecondaryAction`; props `size`, `border`, `narrow`, `spacious`), `DocsPage`, `DocsSection`, `DocsSubsection`, `DocsExample`, `ShowcaseItem` (`title`, `tone`, `caption`), `DocsTable`, `SearchField`, `Table`/`Table.Empty`, `Card`, `Dialog`, `Banner`, `Code`.
- Produces: `export function EmptyStatesPage()`; route `/patterns/empty-states`; story id `Pages/UI Patterns/Empty states` with `parameters.route = '/patterns/empty-states'`, same shape as `SavingPage.stories.tsx`.

- [ ] **Step 1: Create `EmptyStatesPage` with this section order** (ids in parentheses). Intro paragraph: what an empty state is and why it is a moment of guidance, not an error.
  1. `kinds` Kinds of empty state: a `DocsTable` (columns: Kind, When, What to offer) with first use, cleared (everything done or removed), no results (search or filter), error (could not load), no permission. One live `Blankslate` example per kind in `DocsExample`, each with a neutral domain (transactions, budgets, notifications, reports) and an icon from lucide.
  2. `writing` Writing the message: rules as a list (say why it is empty, then what to do; heading is a short noun phrase; description max two sentences; one `PrimaryAction`, `SecondaryAction` only for the alternative path such as "Clear filters" or "Learn more"). Do/Don't pair with `ShowcaseItem tone="do"` and `tone="dont"`.
  3. `placement` Where it appears: three examples, full page (`size="lg"` `spacious`), inside a Card (`size="md"` `border`), inside a table (`Table.Empty` with `size="sm"`). Say which `size` fits which area.
  4. `no-results` No results: example with a `SearchField` above a `Blankslate` whose heading echoes the query ("No results for “rent”") and whose actions are "Clear search"; state the rule to announce the result count in a live region.
  5. `errors` Errors and permissions: Blankslate with retry action (error) and with a "Request access" action (no permission); link to the Notification messaging pattern for when to use a `Banner` instead.
  6. `accessibility` Accessibility: heading level matches the page outline (`Blankslate.Heading as`), the icon is decorative (`aria-hidden` by default), focus is not moved on render, results changes are announced with `role="status"`.
  - Last: a "Components used" list linking to `/components/blankslate`, `/components/table`, `/components/search-field`, `/components/banner` (check each slug exists in `src/data/components.ts` or `src/routes/navigation.ts` before linking; drop the link if not).
  - Examples that need local state (the search example) use a small local component in the same file, like `PaginationDemo` in `NavigationPage.tsx`.

- [ ] **Step 2: Create `EmptyStatesPage.stories.tsx`** copying `SavingPage.stories.tsx` with title `Pages/UI Patterns/Empty states` and route `/patterns/empty-states`.

- [ ] **Step 3: Register the page.** Add the router import and route, the `navigation.ts` item, and the overview entry with summary "Tell people why a space is empty and what to do next." Keep alphabetical order in `navigation.ts` and `patterns`.

- [ ] **Step 4: Check types and lint.** Run `npx tsc -b` and `npm run lint`. Expected: no output from tsc, and oxlint reports 0 warnings and 0 errors.

- [ ] **Step 5: Check the served modules and the page in the browser.** `touch` the new and changed files, run `sh /c/Users/Henrique/AppData/Local/Temp/claude/s/072783996180/scratchpad/check-served.sh 30` (after `cd /e/breu-ui`). Expected: `todos os módulos servidos corretamente`. Then, with the user's server on :5173, load `/patterns/empty-states` at 1280px and 390px through `crawl.mjs` (write `routes.json` with the one route, run `node crawl.mjs 1280` and `node crawl.mjs 390` from the scratchpad). Expected per route: h1 "Empty states", `overflow` ≤ 0, `broken` 0, `errs` empty, `placeholder` false. Stop any helper Chrome started. Tell the user to press Ctrl+F5.

### Task 2: Tables and lists pattern page

**Files:**
- Create: `src/pages/UIPatterns/TablesAndLists/TablesAndListsPage.tsx`
- Create: `src/pages/UIPatterns/TablesAndLists/TablesAndListsPage.stories.tsx`
- Create (only if layout needs it): `src/pages/UIPatterns/TablesAndLists/TablesAndListsPage.scss`
- Modify: `src/routes/router.tsx`, `src/routes/navigation.ts`, `src/pages/UIPatterns/Overview/UIPatternsPage.tsx` (same three registrations as Task 1; slug `tables-and-lists`, label `Tables and lists`, after Saving in alphabetical order)

**Interfaces:**
- Consumes: `Table` (`Table.Container`, `Toolbar`, `BatchActions count onCancel`, `Head`, `Body`, `Row selected`, `Header align sortDirection onSort`, `Cell align rowHeader tone`, `SelectHeader`, `SelectCell`, `Loading columns rows`, `Empty columns`, `Footer`, prop `responsive`, `size`), `Pagination`, `SearchField`, `ActionMenu`, `Label`, `Blankslate`, `Card`, `ActionList`, plus the docs components from Task 1. Read `src/pages/Components/Table/TableOverviewPage.tsx` first for working sample data and sort/selection state code to reuse in shape (do not import from it).
- Produces: `export function TablesAndListsPage()`; route `/patterns/tables-and-lists`; story `Pages/UI Patterns/Tables and lists`.

- [ ] **Step 1: Create `TablesAndListsPage` with this section order:**
  1. `choosing` Table, list or cards: `DocsTable` (Use / When / Example) and short guidance: table for comparing many fields across rows, list (`ActionList`/`NavList`) for one primary field with actions, cards for rich items. One sample of each with the same neutral data (transactions).
  2. `columns` Columns and alignment: rules as a list (text left, numbers and currency right with `align="end"` and tabular numerals, one status column with `Label`, a row header per row via `rowHeader`, max about 6 columns before moving detail to a row page). Do/Don't pair about right-aligned amounts.
  3. `sorting-filtering` Sorting and filtering: live example with `Table.Header sortDirection onSort` on two columns and a `SearchField` in `Table.Toolbar`; rules: one sorted column at a time, ascending first, state shown by icon and `aria-sort` (the Table already sets it), filter above the table, keep the sort when filtering.
  4. `pagination` Pagination or incremental loading: when each fits (`Pagination` for destinations people return to, "Load more" for feeds); footer example with `Table.Footer` and `Pagination`; rule to keep the page size stable and to say the total.
  5. `selection` Selection and bulk actions: example with `SelectHeader`/`SelectCell` and `Table.BatchActions` replacing the toolbar while rows are selected; rules: indeterminate header state, count announced, actions act only on the selection, destructive bulk action confirms (link to the Delete scenario pattern `/scenario-patterns/delete`).
  6. `states` Loading, empty and error: three examples, `Table.Loading` (skeleton rows), `Table.Empty` with a `Blankslate size="sm"` (link to `/patterns/empty-states`), and an error state with a `Banner` above the table and a retry action.
  7. `small-screens` Small screens: explain that under 40rem the table becomes cards (`responsive`), what each cell shows (label above value), that sort buttons are hidden in the card view and the compensation as guidance only: offer another way to choose the order, such as a `Select` above the list. No new component and no images.
  8. `accessibility` Accessibility: `aria-label` or caption on every table, sort state, selection announced through the count in `BatchActions`, keyboard operation of header sort buttons and checkboxes, no layout tables.
  - Last: "Components used" links to `/components/table`, `/components/pagination`, `/components/search-field`, `/components/blankslate`, `/components/banner` (verify each slug before linking).
  - Examples with state (sort, selection, search) are small local components in the same file; every list uses stable `key`s from the data id.

- [ ] **Step 2: Create the story file** with title `Pages/UI Patterns/Tables and lists` and route `/patterns/tables-and-lists`.

- [ ] **Step 3: Register the page** (router import and route, navigation item, overview entry with summary "Show rows of data so people can compare, find and act on them.").

- [ ] **Step 4: Check types and lint.** `npx tsc -b`, `npm run lint`. Expected: clean.

- [ ] **Step 5: Verify in the browser** exactly as Task 1 Step 5 for `/patterns/tables-and-lists`, plus a manual check through CDP at 390px that the first example shows cards and that `document.documentElement.scrollWidth - innerWidth` ≤ 0; and at 1280px that sorting the Amount column reorders rows and that selecting one row shows the `BatchActions` bar with the count.

### Task 3: Whole-batch check

**Files:** none changed unless a check fails.

- [ ] **Step 1: Run the crawl on the full UI patterns set** (`/patterns` and the eight `/patterns/*` routes) at 1280 and 390. Expected: 0 problems.
- [ ] **Step 2: Grep the two new pages** for hex colors (`#[0-9a-fA-F]{3,8}`), `px` in SCSS, long size names (`small|medium|large`), and GitHub or job wording (`GitHub|repository|interview|job`). Expected: no matches.
- [ ] **Step 3: Check the dark theme** by toggling the theme in the page header and confirming the examples remain legible (no hard-coded colors; visual check by screenshot through `shot.mjs`).
- [ ] **Step 4: Report** to the user in Portuguese: what was built, what was verified and what was not (screen readers, real phones). Do not commit. Offer batch 2 (rework of the six existing patterns) and the later new patterns.
