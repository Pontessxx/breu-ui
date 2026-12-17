import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function StackAccessibilityPage() {
  return (
    <ComponentPage
      name="Stack"
      slug="stack"
      description="Stack lays out its children in a column or a row, with the same space between them"
      status="Experimental"
      source="src/components/atoms/Stack"
      storybookId="atoms-stack"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>It is a plain div, with no meaning of its own.</li>
          <li>The reading order is the order in the code.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Use a list</b> when the items are a list, with {c('as="ul"')} and {c('as="li"')}.</li>
          <li><b>Keep the visual order equal to the code order.</b></li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
