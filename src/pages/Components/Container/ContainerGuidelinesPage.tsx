import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function ContainerGuidelinesPage() {
  return (
    <ComponentPage
      name="Container"
      slug="container"
      description="Container gives the content of a page its width and side margins"
      status="Experimental"
      source="src/components/atoms/Container"
      storybookId="atoms-container"
    >
      <DocsSection id="use" title="Usage">
        <ul>
          <li>One container per page area; do not nest them.</li>
          <li>Use {c('full')} only when the content needs the room, like a wide table.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
