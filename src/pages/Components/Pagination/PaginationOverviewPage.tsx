import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { Pagination } from '../../../components/molecules/Pagination/Pagination.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const REACT = "import { useState } from 'react'"
const IMPORT = "import { Pagination } from './components/molecules/Pagination/Pagination.tsx'"
const STATE = 'const [page, setPage] = useState(2)'
const CHANGE = 'onPageChange={(_event, next) => setPage(next)}'

type DemoProps = Partial<React.ComponentProps<typeof Pagination>>

/** Os exemplos são controlados: a página atual vive no estado de quem usa. */
function Demo({ start = 2, ...props }: DemoProps & { start?: number }) {
  const [page, setPage] = useState(start)
  return <Pagination pageCount={10} {...props} currentPage={page} onPageChange={(_event, next) => setPage(next)} />
}

export function PaginationOverviewPage() {
  return (
    <ComponentPage
      name="Pagination"
      slug="pagination"
      description="Pagination is a horizontal set of links to navigate paginated content"
      status="Experimental"
      source="src/components/molecules/Pagination"
      storybookId="molecules-pagination"
    >
      <p>
        Pagination renders a list of page links, so people can move through content that is split into sequential pages.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Pagination is controlled. Keep the current page in state, pass it as {c('currentPage')}, and update it in{' '}
            {c('onPageChange')}, which receives the click event and the number of the page.
          </p>
          <CodeExample
            imports={[REACT, IMPORT]}
            name="DefaultPagination"
            setup={STATE}
            code={`<Pagination
  pageCount={10}
  currentPage={page}
  ${CHANGE}
/>`}
          >
            <Demo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="margin-pages" title="Pages at the start and end">
          <p>
            {c('marginPageCount')} sets how many pages are always visible at the start and at the end. The default is 1: the
            first and the last page.
          </p>
          <CodeExample
            imports={[REACT, IMPORT]}
            name="PaginationWithMargins"
            setup="const [page, setPage] = useState(9)"
            code={`<Pagination
  marginPageCount={4}
  pageCount={15}
  currentPage={page}
  ${CHANGE}
/>`}
          >
            <Demo start={9} pageCount={15} marginPageCount={4} />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="surrounding-pages" title="Pages around the current one">
          <p>
            {c('surroundingPageCount')} sets how many pages show on each side of the current page. The default is 2. The first
            and the last page stay visible even when it is 0.
          </p>
          <CodeExample
            imports={[REACT, IMPORT]}
            name="PaginationWithSurroundingPages"
            setup="const [page, setPage] = useState(9)"
            code={`<Pagination
  surroundingPageCount={4}
  pageCount={15}
  currentPage={page}
  ${CHANGE}
/>`}
          >
            <Demo start={9} pageCount={15} surroundingPageCount={4} />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="previous-next" title="Previous and next only">
          <p>
            With {c('showPages={false}')} only the Previous and Next links stay. It forces people to go in sequence.
          </p>
          <CodeExample
            imports={[REACT, IMPORT]}
            name="PreviousAndNextPagination"
            setup={STATE}
            code={`<Pagination
  showPages={false}
  pageCount={10}
  currentPage={page}
  ${CHANGE}
/>`}
          >
            <Demo showPages={false} />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="links" title="With real URLs">
          <p>
            Every page should have a URL. Pass {c('hrefBuilder')}, which receives the number and returns the address, and each
            page becomes a link instead of a button. {c('onPageChange')} still runs on click. Leave it out when the link should
            simply load the page, or call {c('event.preventDefault()')} in it to update the content in place.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="PaginationWithLinks"
            code={`<Pagination
  pageCount={10}
  currentPage={2}
  hrefBuilder={(page) => \`/articles?page=\${page}\`}
/>`}
          >
            <Pagination pageCount={10} currentPage={2} hrefBuilder={(page) => `/components/pagination?page=${page}`} />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="pagination-props" title="Pagination">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('currentPage'), c('number'), 'Required', 'The page that is selected, from 1 to pageCount.'],
              [c('pageCount'), c('number'), 'Required', 'The total number of pages.'],
              [c('onPageChange'), c('(event, page: number) => void'), '–', 'Called with the click event and the number of the page.'],
              [c('marginPageCount'), c('number'), c('1'), 'How many pages are always visible at the start and at the end.'],
              [c('surroundingPageCount'), c('number'), c('2'), 'How many pages show on each side of the current page.'],
              [c('showPages'), c('boolean'), c('true'), 'Shows the page numbers. With false, only Previous and Next.'],
              [c('hrefBuilder'), c('(page: number) => string'), '–', 'The address of a page. With it, each page is a link.'],
              [c('aria-label'), c('string'), c('Pagination'), 'The name of the navigation landmark.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="not-built" title="Not in Breu yet">
        <p>
          The Primer component also takes {c('renderPage')}, to draw each page link yourself, and a {c('showPages')} that
          changes with the viewport. Breu has neither. The second is on purpose: the accessibility guidance says content that
          shows on wide screens must also show on narrow ones, so Breu lets the pages wrap into more lines instead.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
