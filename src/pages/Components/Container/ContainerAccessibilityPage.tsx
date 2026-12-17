import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function ContainerAccessibilityPage() {
  return (
    <ComponentPage
      name="Container"
      slug="container"
      description="Container gives the content of a page its width and side margins"
      status="Experimental"
      source="src/components/atoms/Container"
      storybookId="atoms-container"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>It adds no meaning.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Use {c('as="main"')}</b> on the main content of the page, once.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
