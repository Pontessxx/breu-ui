import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function LabelGroupAccessibilityPage() {
  return (
    <ComponentPage
      name="LabelGroup"
      slug="labelgroup"
      description="LabelGroup lays out related labels and hides what does not fit"
      status="Experimental"
      source="src/components/molecules/LabelGroup"
      storybookId="molecules-labelgroup"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>By default it is a list, so the number of items is announced.</li>
          <li>The button says “Show +N more” and whether it is open.</li>
          <li>The surface keeps focus inside, closes with {c('Escape')} and gives focus back.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Keep a logical order:</b> the hidden ones are the last ones.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>The component has not been tested with NVDA, JAWS or VoiceOver.</p>
      </DocsSection>
    </ComponentPage>
  )
}
