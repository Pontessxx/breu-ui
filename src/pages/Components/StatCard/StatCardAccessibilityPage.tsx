import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function StatCardAccessibilityPage() {
  return (
    <ComponentPage
      name="StatCard"
      slug="statcard"
      description="StatCard shows one number with its context"
      status="Experimental"
      source="src/components/molecules/StatCard"
      storybookId="molecules-statcard"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>The trend arrow has a name: Up, Down or No change.</li>
          <li>The sign and the number say the change; color is not the only sign.</li>
          <li>While loading, the card says it is busy.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Write the label in full:</b> the number alone means nothing.</li>
          <li><b>Keep the sign</b> in {c('value')}, like “+12%”.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>The component has not been tested with NVDA, JAWS or VoiceOver.</p>
      </DocsSection>
    </ComponentPage>
  )
}
