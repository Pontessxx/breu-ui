import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function SplitPageLayoutGuidelinesPage() {
  return (
    <ComponentPage
      name="SplitPageLayout"
      slug="splitpagelayout"
      description="SplitPageLayout puts a side pane next to the content of a page"
      status="Experimental"
      source="src/components/molecules/SplitPageLayout"
      storybookId="molecules-splitpagelayout"
    >
      <DocsSection id="when" title="When to use it">
        <DocsTable
          columns={['Use', 'When']}
          rows={[
            [c('SplitPageLayout'), 'A page with a second column that belongs to it: the sections of a settings page, the filters of a list, the details of a selected row.'],
            [<Link key="appshell" to="/components/appshell">AppShell</Link>, 'The frame of the whole app. The main navigation lives there, not in a pane.'],
            [<Link key="stack" to="/components/stack">Stack</Link>, 'A row or a column of items with even gaps, with no fixed side column.'],
            [<Link key="container" to="/components/container">Container</Link>, 'Only the width and the side margins of the page.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="placement" title="Where the pane goes">
        <ul>
          <li>At the start, for what leads into the content: sections, filters, a list to choose from.</li>
          <li>At the end, for what adds to the content: details, history, help.</li>
          <li>Do not put a pane on both sides. If the page needs three columns, split it into two pages.</li>
        </ul>
      </DocsSection>

      <DocsSection id="width" title="Width">
        <ul>
          <li>Use {c('sm')} (15rem) for a list of short links, like the AppShell sidebar.</li>
          <li>Use {c('md')} (20rem) for filters and short forms. It is the default.</li>
          <li>Use {c('lg')} (25rem) for details with text. Beyond it, the content gets too narrow.</li>
          <li>
            Make it {c('resizable')} only when the pane shows content of very different lengths, like long names. A fixed
            width is simpler and more predictable.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="small" title="Small screens">
        <ul>
          <li>The columns stack below 36rem of width, in the order of the code. The first one in the code comes first.</li>
          <li>So put the shorter one first, or the one that decides what the other shows. A pane that is a long list pushes the content far down.</li>
          <li>A sticky pane becomes a normal block when stacked.</li>
        </ul>
      </DocsSection>

      <DocsSection id="dont" title="Avoid">
        <ul>
          <li>Nesting a SplitPageLayout inside another one.</li>
          <li>Hiding something important only in the pane: on a small screen it ends up far from where people look.</li>
          <li>Putting a second {c('main')} inside the Content. The page already has one.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
