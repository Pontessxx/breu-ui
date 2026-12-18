import { Button } from '../../../components/atoms/Button/Button.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { Pagination } from '../../../components/molecules/Pagination/Pagination.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { usePagination } from '../../../hooks/usePagination.ts'
import { c, hookLink, stack } from '../helpers.tsx'
import { HookPage } from '../hook.tsx'

const IMPORTS = [
  "import { Pagination } from './components/molecules/Pagination/Pagination.tsx'",
  "import { usePagination } from './hooks/usePagination.ts'",
]

const TRANSACTIONS = Array.from({ length: 47 }, (_, index) => `Transaction ${index + 1}`)

function ListDemo() {
  const { page, pageCount, setPage, start, end } = usePagination({ totalItems: TRANSACTIONS.length, pageSize: 5 })
  return (
    <div style={stack}>
      <p style={{ margin: 0 }} data-testid="range">
        Showing {start + 1}–{end} of {TRANSACTIONS.length}
      </p>
      <ul style={{ margin: 0, paddingInlineStart: 'var(--space-lg)' }} data-testid="rows">
        {TRANSACTIONS.slice(start, end).map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <Pagination currentPage={page} pageCount={pageCount} onPageChange={(_, next) => setPage(next)} />
    </div>
  )
}

function ItemsDemo() {
  const { page, pageCount, items, first, previous, next, last, hasPrevious, hasNext } = usePagination({ pageCount: 20, defaultPage: 9 })
  return (
    <div style={stack}>
      <p style={{ margin: 0 }}>
        Page <strong data-testid="page">{page}</strong> of {pageCount}. Items:{' '}
        <strong data-testid="items">{items.map((item) => (typeof item === 'number' ? item : '…')).join(' ')}</strong>
      </p>
      <div style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap' }}>
        <Button size="sm" variant="secondary" disabled={!hasPrevious} onClick={first}>First</Button>
        <Button size="sm" variant="secondary" disabled={!hasPrevious} onClick={previous}>Previous</Button>
        <Button size="sm" variant="secondary" disabled={!hasNext} onClick={next}>Next</Button>
        <Button size="sm" variant="secondary" disabled={!hasNext} onClick={last}>Last</Button>
      </div>
    </div>
  )
}

export function UsePaginationPage() {
  return (
    <HookPage
      name="usePagination"
      source="src/hooks/usePagination.ts"
      importFrom="./hooks/usePagination.ts"
      related={[
        <>{hookLink('useSelection')}: select rows across the pages of a list.</>,
        <>{hookLink('useLocalStorage')}: to remember the page size someone chose.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="With the Pagination component">
          <p>
            Give the total and the page size. {c('start')} and {c('end')} are the indexes to slice the list, and the same
            page and count go to {c('Pagination')}.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="Transactions"
            setup={`const { page, pageCount, setPage, start, end } = usePagination({ totalItems: transactions.length, pageSize: 5 })`}
            code={`<p>Showing {start + 1}–{end} of {transactions.length}</p>
<ul>
  {transactions.slice(start, end).map((name) => <li key={name}>{name}</li>)}
</ul>
<Pagination currentPage={page} pageCount={pageCount} onPageChange={(_, next) => setPage(next)} />`}
          >
            <ListDemo />
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="items" title="Your own control">
          <p>
            {c('items')} is the list of numbers to show, with {c('gap-start')} and {c('gap-end')} where there is a jump.
            Use it to draw a control that is not the standard one.
          </p>
          <CodeExample
            imports={["import { Button } from './components/atoms/Button/Button.tsx'", "import { usePagination } from './hooks/usePagination.ts'"]}
            name="PageControls"
            setup={`const { page, pageCount, items, first, previous, next, last, hasPrevious, hasNext } = usePagination({
  pageCount: 20,
  defaultPage: 9,
})`}
            code={`<p>Page {page} of {pageCount}: {items.map((item) => (typeof item === 'number' ? item : '…')).join(' ')}</p>
<Button disabled={!hasPrevious} onClick={first}>First</Button>
<Button disabled={!hasPrevious} onClick={previous}>Previous</Button>
<Button disabled={!hasNext} onClick={next}>Next</Button>
<Button disabled={!hasNext} onClick={last}>Last</Button>`}
          >
            <ItemsDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          columns={['Option', 'Type', 'Default', 'Description']}
          rows={[
            [c('pageCount'), c('number'), '–', 'The total of pages. Or pass totalItems and pageSize.'],
            [c('totalItems'), c('number'), c('0'), 'How many items the list has.'],
            [c('pageSize'), c('number'), c('10'), 'Items per page, with totalItems.'],
            [c('defaultPage'), c('number'), c('1'), 'The first page, when the hook keeps the state.'],
            [c('page'), c('number'), '–', 'Controls the page from outside.'],
            [c('onPageChange'), c('(page: number) => void'), '–', 'Called when the page changes.'],
            [c('marginPageCount'), c('number'), c('1'), 'Pages always shown at the start and the end.'],
            [c('surroundingPageCount'), c('number'), c('2'), 'Pages on each side of the current one.'],
          ]}
        />
        <DocsTable
          columns={['Returns', 'Type', 'Description']}
          rows={[
            [c('page, pageCount'), c('number'), 'The current page, always between 1 and the total.'],
            [c('setPage'), c('(page: number) => void'), 'Goes to a page. Out-of-range values are brought back into range.'],
            [c('first, previous, next, last'), c('() => void'), 'Shortcuts.'],
            [c('hasPrevious, hasNext'), c('boolean'), 'For disabling the buttons.'],
            [c('items'), c('(number | "gap-start" | "gap-end")[]'), 'The numbers to draw.'],
            [c('start, end'), c('number'), 'The slice of the list for this page.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="guidelines" title="Guidelines">
        <ul>
          <li>When the list gets shorter and the current page no longer exists, the hook shows the last page.</li>
          <li>For a list that grows as people scroll, use {c('useInView')} instead.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
