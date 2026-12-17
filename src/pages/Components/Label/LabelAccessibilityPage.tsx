import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

export function LabelAccessibilityPage() {
  return (
    <ComponentPage
      name="Label"
      slug="label"
      description="Label shows the category or the status of something"
      status="Experimental"
      source="src/components/atoms/Label"
      storybookId="atoms-label"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>It is a styled span, with no extra meaning.</li>
          <li>The variants use pairs of Breu color tokens.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Write the meaning in the text,</b> not only in the color.</li>
          <li><b>Put several labels in a list,</b> with LabelGroup.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>The component has not been tested with NVDA, JAWS or VoiceOver.</p>
      </DocsSection>
    </ComponentPage>
  )
}
