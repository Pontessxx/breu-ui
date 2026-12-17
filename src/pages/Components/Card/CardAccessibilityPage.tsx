import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function CardAccessibilityPage() {
  return (
    <ComponentPage
      name="Card"
      slug="card"
      description="Card groups the content of one subject in a box"
      status="Experimental"
      source="src/components/molecules/Card"
      storybookId="molecules-card"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>A link card has one link, on the heading, so it is read once.</li>
          <li>The focus ring goes around the whole card.</li>
          <li>The image is decorative.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Choose the heading level</b> with {c('as')}.</li>
          <li><b>Say in words</b> why a card is disabled.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>The component has not been tested with NVDA, JAWS or VoiceOver.</p>
      </DocsSection>
    </ComponentPage>
  )
}
