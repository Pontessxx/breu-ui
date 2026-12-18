import { Code as InlineCode } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { UnderlineNav } from '../../../components/molecules/UnderlineNav/UnderlineNav.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'
import { ArrowLeftRight, LayoutDashboard } from 'lucide-react'

const c = (text: string) => <InlineCode size="md">{text}</InlineCode>

export function UnderlineNavGuidelinesPage() {
  return (
    <ComponentPage
      name="UnderlineNav"
      slug="underlinenav"
      description="UnderlineNav is used to display navigation in a horizontal tabbed format"
      status="Experimental"
      source="src/components/molecules/UnderlineNav"
      storybookId="molecules-underlinenav"
    >
      <DocsSection id="anatomy" title="Anatomy">
        <DocsTable
          columns={['Part', 'Description']}
          rows={[
            ['Item', 'A link to a view. Activating it goes to the view.'],
            ['Current item', 'The view the person is in. It has the line under it, and a stronger text.'],
            ['Label', 'The title of the view.'],
            ['Leading icon', 'Optional. It helps to find the item, and never replaces the label.'],
            ['Counter', 'Optional. A count next to the label.'],
            ['Overflow menu', 'A “…” button that holds the items that do not fit.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li><b>Discrete content.</b> Each item loads its own content, with its own URL.</li>
          <li><b>A default item.</b> One item is current when the page loads.</li>
          <li><b>Few items.</b> For a larger menu, use a NavList.</li>
          <li><b>Complete views.</b> A view lets people finish their task without switching to another one.</li>
          <li><b>Non-sequential.</b> People can go to any item, in any order. For steps, use another pattern.</li>
        </ul>
      </DocsSection>

      <DocsSection id="content" title="Content">
        <p>
          The label is the title of the view. Keep it clear, short and concise. Do not rely on an icon or a tooltip to
          explain an item.
        </p>
        <DoDont
          do="Use a label that says what the view is."
          dont="Do not drop the label and leave only the icon."
          doSample={
            <UnderlineNav aria-label="Do: label and icon">
              <UnderlineNav.Item href="#a" aria-current="page" leadingVisual={LayoutDashboard}>Overview</UnderlineNav.Item>
              <UnderlineNav.Item href="#b" leadingVisual={ArrowLeftRight}>Transactions</UnderlineNav.Item>
            </UnderlineNav>
          }
          dontSample={
            <UnderlineNav aria-label="Dont: only icons">
              <UnderlineNav.Item href="#a" aria-current="page" leadingVisual={LayoutDashboard}>{'​'}</UnderlineNav.Item>
              <UnderlineNav.Item href="#b" leadingVisual={ArrowLeftRight}>{'​'}</UnderlineNav.Item>
            </UnderlineNav>
          }
        />
      </DocsSection>

      <DocsSection id="hierarchy" title="Hierarchy">
        <p>
          The items can switch between subpages of a larger context, or between content panels of a section. Avoid more than
          two levels of tabs. If you need more, rethink the information architecture, take a layer out, or use a NavList for
          one level.
        </p>
        <DocsSubsection id="stacking" title="Do not stack">
          <p>
            Do not put one UnderlineNav right above another to show a hierarchy. Use a NavList for the higher level.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="layout" title="Layout">
        <ul>
          <li><b>Placement.</b> Put it right above the content it changes.</li>
          <li><b>Alignment.</b> Align it to the left, and make it as wide as the content. It should not go past the edges of that content.</li>
          <li><b>A clear start and end.</b> Make it clear where the content that changes begins and ends, with spacing, borders or headings.</li>
        </ul>
        <p>
          UnderlineNav is for links. When the choice is a filter, a sort or a format of the same view, use a {c('SegmentedControl')}.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
