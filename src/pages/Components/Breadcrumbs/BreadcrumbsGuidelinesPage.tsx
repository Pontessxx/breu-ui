import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Breadcrumbs } from '../../../components/molecules/Breadcrumbs/Breadcrumbs.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const here = '/components/breadcrumbs/guidelines'

export function BreadcrumbsGuidelinesPage() {
  return (
    <ComponentPage
      name="Breadcrumbs"
      slug="breadcrumbs"
      description="Breadcrumbs show the current page or context within the site and let people move between levels of the hierarchy"
      status="Experimental"
      source="src/components/molecules/Breadcrumbs"
      storybookId="molecules-breadcrumbs"
    >
      <DocsSection id="anatomy" title="Anatomy">
        <DocsTable
          columns={['Part', 'Description']}
          rows={[
            ['Links', 'One for each parent of the current page, from the highest down.'],
            ['Dividers', 'A chevron between two levels. It is decoration, and is hidden from screen readers.'],
            ['Current page', 'The last item. It has a heavier text, and is not a link people can follow.'],
            ['Overflow menu', 'Only when items do not fit and overflow is menu or menu-with-root: a button with “…”.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="best-practices" title="Best practices">
        <p>Breadcrumbs are most useful on pages that:</p>
        <ul>
          <li>are deeply nested in the site,</li>
          <li>have no navigation for the section,</li>
          <li>need a quick way back to the parent page.</li>
        </ul>
        <p>Each item has a link, and the last one shows the current page.</p>

        <DocsSubsection id="length" title="Breadcrumb length">
          <p>
            Keep the chain short. The Primer component takes up to 10 items. Breu has no fixed limit, but past four or five levels
            the structure of the site is probably the problem. When the chain is long, use {c('overflow="menu"')} so it does not
            take several lines.
          </p>
          <DoDont
            do="Show the path to the page, with the same names the pages use as titles."
            dont="Do not show the steps the person took. Breadcrumbs show the hierarchy, not the history."
            doSample={
              <Breadcrumbs>
                <Breadcrumbs.Item to={here}>Home</Breadcrumbs.Item>
                <Breadcrumbs.Item to={here}>Settings</Breadcrumbs.Item>
                <Breadcrumbs.Item selected>Billing</Breadcrumbs.Item>
              </Breadcrumbs>
            }
            dontSample={
              <Breadcrumbs>
                <Breadcrumbs.Item to={here}>Search</Breadcrumbs.Item>
                <Breadcrumbs.Item to={here}>Results</Breadcrumbs.Item>
                <Breadcrumbs.Item selected>Billing</Breadcrumbs.Item>
              </Breadcrumbs>
            }
          />
        </DocsSubsection>

        <DocsSubsection id="not-a-menu" title="Do not replace the main navigation">
          <p>
            Breadcrumbs help people go up. They do not replace the side menu or the tabs, which are how people go across. Use
            them together with the navigation of the site.
          </p>
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
