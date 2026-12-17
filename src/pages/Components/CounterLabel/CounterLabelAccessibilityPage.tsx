import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

export function CounterLabelAccessibilityPage() {
  return (
    <ComponentPage
      name="CounterLabel"
      slug="counterlabel"
      description="CounterLabel adds a count to a navigation item or a button"
      status="Experimental"
      source="src/components/atoms/CounterLabel"
      storybookId="atoms-counterlabel"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>It is text, read after what comes before it.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Keep the text next to it,</b> so the number has a meaning.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>The component has not been tested with NVDA, JAWS or VoiceOver.</p>
      </DocsSection>
    </ComponentPage>
  )
}
