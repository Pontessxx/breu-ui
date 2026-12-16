import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { Pagination } from '../../../components/molecules/Pagination/Pagination.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

function Demo({ pageCount = 10, start = 2, showPages = true }: { pageCount?: number; start?: number; showPages?: boolean }) {
  const [page, setPage] = useState(start)
  return <Pagination pageCount={pageCount} showPages={showPages} currentPage={page} onPageChange={(_event, next) => setPage(next)} />
}

export function PaginationGuidelinesPage() {
  return (
    <ComponentPage
      name="Pagination"
      slug="pagination"
      description="Pagination is a horizontal set of links to navigate paginated content"
      status="Experimental"
      source="src/components/molecules/Pagination"
      storybookId="molecules-pagination"
    >
      <DocsSection id="anatomy" title="Anatomy">
        <DocsTable
          columns={['Part', 'Description']}
          rows={[
            ['Previous page link', 'Always goes to the page before the current one. It is disabled on the first page.'],
            ['Next page link', 'Always goes to the page after the current one. It is disabled on the last page.'],
            ['Page numbers', 'Let people skip to the page the number stands for.'],
            ['Current page', 'The page people are on. It has a filled background.'],
            ['Truncation indicator', 'A “…” that shows a group of pages was skipped.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li>Give every page a URL, so people can bookmark it and share it.</li>
          <li>Paginate content that is easier to browse in parts.</li>
          <li>Place Pagination at the end of the page content, right below the collection it controls.</li>
          <li>If the content fits in a single page, do not render Pagination.</li>
        </ul>

        <DocsSubsection id="items-per-page" title="Items per page">
          <p>
            Do not show too many or too few items on a page. Too many is overwhelming. Too few is frustrating to browse, because
            people have to click all the time.
          </p>
        </DocsSubsection>

        <DocsSubsection id="one-page" title="A single page">
          <DoDont
            do="Render Pagination only when there is more than one page."
            dont="Do not render a Pagination for one page. It adds a control that does nothing."
            doSample={<Demo pageCount={10} />}
            dontSample={<Demo pageCount={1} start={1} />}
          />
        </DocsSubsection>

        <DocsSubsection id="sequence" title="When the order matters">
          <p>
            For content that people read in order, like the steps of a guide, use {c('showPages={false}')}. They go forward and
            back, and do not skip.
          </p>
          <DoDont
            do="Show only Previous and Next when people should read in sequence."
            dont="Do not offer numbers for steps that depend on each other."
            doSample={<Demo showPages={false} />}
            dontSample={<Demo />}
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
