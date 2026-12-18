import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function UnderlinePanelsAccessibilityPage() {
  return (
    <ComponentPage
      name="UnderlinePanels"
      slug="underlinepanels"
      description="UnderlinePanels are tabs that switch the content of the same page"
      status="Experimental"
      source="src/components/molecules/UnderlinePanels"
      storybookId="molecules-underlinepanels"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>The roles are tablist, tab and tabpanel, each tab linked to its panel.</li>
          <li>Only the open tab is reached with {c('Tab')}; the arrows move between tabs, and {c('Home')} and {c('End')} go to the first and the last.</li>
          <li>The tab opens when it receives focus by the arrows.</li>
          <li>The panel is reached with {c('Tab')} after the tabs.</li>
          <li>The other panels stay hidden from screen readers.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Name the set</b> with {c('aria-label')}.</li>
          <li><b>Keep one Panel for each Tab,</b> in the same order.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>The component has not been tested with NVDA, JAWS or VoiceOver.</p>
      </DocsSection>
    </ComponentPage>
  )
}
