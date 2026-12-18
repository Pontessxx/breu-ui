import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

export function UnderlinePanelsGuidelinesPage() {
  return (
    <ComponentPage
      name="UnderlinePanels"
      slug="underlinepanels"
      description="UnderlinePanels are tabs that switch the content of the same page"
      status="Experimental"
      source="src/components/molecules/UnderlinePanels"
      storybookId="molecules-underlinepanels"
    >
      <DocsSection id="choose" title="Tabs, UnderlineNav or SegmentedControl">
        <ul>
          <li><b>UnderlinePanels</b>: parts of the same page, each with its content.</li>
          <li><b>UnderlineNav</b>: other pages, each with its own address.</li>
          <li><b>SegmentedControl</b>: the same data, shown in another way.</li>
        </ul>
      </DocsSection>

      <DocsSection id="use" title="Usage">
        <ul>
          <li>Keep the titles short, one or two words.</li>
          <li>Order from the most to the least used.</li>
          <li>Do not put one set of tabs inside another.</li>
          <li>Use a counter only for what really is a count of items.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
