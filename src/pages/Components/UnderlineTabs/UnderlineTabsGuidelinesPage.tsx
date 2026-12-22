import { ArrowLeftRight, LayoutDashboard } from 'lucide-react'
import { Code as InlineCode } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { UnderlineTabs } from '../../../components/molecules/UnderlineTabs/UnderlineTabs.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <InlineCode size="md">{text}</InlineCode>

export function UnderlineTabsGuidelinesPage() {
  return (
    <ComponentPage
      name="UnderlineTabs"
      slug="underlinetabs"
      description="UnderlineTabs are titles in a row, with a line under the current one. They link to pages or swap the content of the same page"
      status="Ready"
      source="src/components/molecules/UnderlineTabs"
      storybookId="molecules-underlinetabs"
    >
      <DocsSection id="choose" title="Links, tabs or SegmentedControl">
        <ul>
          <li><b>Links</b> (items with {c('to')} or {c('href')}): other pages, each with its own address.</li>
          <li><b>Tabs</b> (items with no address, and the panels): parts of the same page, each with its content.</li>
          <li><b>SegmentedControl</b>: the same data, shown in another way, like a list or a board.</li>
        </ul>
      </DocsSection>

      <DocsSection id="anatomy" title="Anatomy">
        <DocsTable
          columns={['Part', 'Description']}
          rows={[
            ['Item', 'A link to a view, or a tab. Activating a link goes to the view, and activating a tab opens its panel.'],
            ['Current item', 'The view the person is in. It has the line under it, and a stronger text.'],
            ['Label', 'The title of the view.'],
            ['Leading icon', 'Optional. It helps to find the item, and never replaces the label.'],
            ['Counter', 'Optional. A count next to the label.'],
            ['Panel', 'Tabs only. The content of a tab, in the same page.'],
            ['Overflow menu', 'Links only. A “…” button that holds the items that do not fit. Tabs scroll sideways instead.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li><b>Discrete content.</b> Each link loads its own content, with its own URL. Each tab has its own panel.</li>
          <li><b>A default item.</b> One item is current when the page loads.</li>
          <li><b>Few items.</b> For a larger menu of links, use a NavList.</li>
          <li><b>Complete views.</b> A view lets people finish their task without switching to another one.</li>
          <li><b>Non-sequential.</b> People can go to any item, in any order. For steps, use another pattern.</li>
          <li><b>Short titles.</b> One or two words, ordered from the most to the least used.</li>
          <li><b>Counters.</b> Use one only for what really is a count of items.</li>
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
            <UnderlineTabs aria-label="Do: label and icon">
              <UnderlineTabs.Item href="#a" aria-current="page" leadingVisual={LayoutDashboard}>Overview</UnderlineTabs.Item>
              <UnderlineTabs.Item href="#b" leadingVisual={ArrowLeftRight}>Transactions</UnderlineTabs.Item>
            </UnderlineTabs>
          }
          dontSample={
            <UnderlineTabs aria-label="Dont: only icons">
              <UnderlineTabs.Item href="#a" aria-current="page" leadingVisual={LayoutDashboard}>{'​'}</UnderlineTabs.Item>
              <UnderlineTabs.Item href="#b" leadingVisual={ArrowLeftRight}>{'​'}</UnderlineTabs.Item>
            </UnderlineTabs>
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
            Do not put one set of UnderlineTabs right above another, or inside a panel of another, to show a hierarchy. Use a
            NavList for the higher level.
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
          When the choice is a filter, a sort or a format of the same view, use a {c('SegmentedControl')}.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
