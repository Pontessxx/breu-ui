import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function BlankslateAccessibilityPage() {
  return (
    <ComponentPage
      name="Blankslate"
      slug="blankslate"
      description="Blankslate is used as a placeholder to tell people why content is missing and what to do next"
      status="Experimental"
      source="src/components/molecules/Blankslate"
      storybookId="molecules-blankslate"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>The visual is hidden from screen readers, unless it has an {c('aria-label')}.</li>
          <li>The heading is a real heading.</li>
          <li>Actions are buttons or links, reached with {c('Tab')}.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Choose the heading level</b> with {c('as')}, to fit the page.</li>
          <li><b>Put the meaning of the visual in the text,</b> or give it an {c('aria-label')}.</li>
          <li><b>Announce the empty result</b> when it follows a search or a filter: the component does not do it.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>The component has not been tested with NVDA, JAWS or VoiceOver.</p>
      </DocsSection>
    </ComponentPage>
  )
}
