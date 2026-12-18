# UI Patterns: improve the existing six and add new ones (design)

Short design. Approved by the user in chat on 2026-12-18 ("os dois, pode começar pelo Empty states e Tables").

## Intent and why

The six UI patterns (Data visualization, Forms, Loading, Navigation, Notification messaging, Saving) were written before
Breu had Blankslate, Table, AppShell, DateRangePicker and the real Toast (`useToast`). They show static samples, mention
none of those pieces and still carry job-tracker wording. Breu also serves a finance app and others, so patterns must be
domain-neutral. The goal is for the patterns to be the recipe layer on top of the finished components.

## Goals

- Add new patterns, in batches. Batch 1: **Empty states** and **Tables and lists**.
- Later batches: Responsive layout, Dates/numbers/currency, Errors and degraded states, Progressive disclosure.
- Update the six existing patterns: real components in the examples, neutral domain, links to the newer components
  (Blankslate in Loading/Saving, AppShell in Navigation, `useToast` in Notification messaging and Saving).
- Each new pattern: 3+ sections, live examples, Do/Don't, links to the components it uses, page story (the status page does not list
  patterns, so no row), entry in `navigation.ts`, route in `router.tsx` and card in the UI patterns overview.

## Non-goals

- No new components and no new tokens. Patterns use only what exists.
- No charts (they live in the products). No GitHub-specific content.
- Scenario patterns are not changed here (they may link to the new patterns).

## Anti-goals

- Patterns that restate a component page. A pattern says which components to combine and which rules decide the details,
  then links out.
- Job-tracker-only examples. Mix finance and neutral domains.

## Constraints (standing rules)

Only DS tokens, no hex, no px (rem), no invented tokens, sizes `xs..xl`, composition APIs, English content, no build and no
dev server without permission, no commit without being asked, verify in the browser at 1280px and 390px.

## Approaches considered

1. **New patterns first, then rework the six.** Quick visible value, but the new pages would be the only up-to-date ones for a while.
2. **Rework the six first, then new.** Consistent, but the user sees nothing new for a long time.
3. **Batches, new before old (chosen by the user):** Empty states and Tables first. They exercise the new components and
   show how a modern pattern page should look. The six existing pages are reworked in the following batches using that as the model.

## Batch 1 content

**Empty states** (`/patterns/empty-states`, uses Blankslate, Button, Link, SearchField, Banner)
- Kinds: first use, nothing yet after clearing, no search or filter results, error, no permission.
- Copy rules: say why it is empty, then what to do; one primary action.
- Where to use it (page, card, table, list, inside a dialog), sizes, `border` and `narrow`.
- Do/Don't; accessibility (heading level, focus, live region when results change).

**Tables and lists** (`/patterns/tables-and-lists`, uses Table, Pagination, SearchField, ActionMenu, Checkbox, Label, Blankslate)
- Table vs list vs cards; choosing columns, alignment (numbers right, `tnum`), density.
- Sorting, filtering, pagination vs incremental loading, selection and bulk actions.
- Loading, empty and error rows (skeletons, Blankslate in `Table.Empty`).
- Mobile: the table becomes cards under 40rem; what is lost (sort buttons) and how to compensate.
- Do/Don't; accessibility (caption, sort state, row selection announcements).

## Left to the builder

Exact examples and wording, section order within the rule above, page story set, and how the overview card list is ordered
(alphabetical, like the existing list).
