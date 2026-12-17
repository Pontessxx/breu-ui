import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Container } from '../../../components/atoms/Container/Container.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'
import { LayoutBox } from '../LayoutBox.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const IMPORT = "import { Container } from './components/atoms/Container/Container.tsx'"
const full = { width: '100%' } as const

export function ContainerOverviewPage() {
  return (
    <ComponentPage
      name="Container"
      slug="container"
      description="Container gives the content of a page its width and side margins"
      status="Experimental"
      source="src/components/atoms/Container"
      storybookId="atoms-container"
    >
      <p>Use one around the content of each page.</p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="page" title="Page width">
          <p>Up to 1080px, centered. The side margin is 1.75rem, or 1rem below 768px.</p>
          <CodeExample imports={[IMPORT]} name="PageContainer" code={`<Container>
  <div>up to 1080px</div>
</Container>`}>
            <div style={full}>
              <Container>
                <LayoutBox tall>up to 1080px</LayoutBox>
              </Container>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="full" title="Full width">
          <p>For apps with large tables.</p>
          <CodeExample imports={[IMPORT]} name="FullContainer" code={`<Container width="full">
  <div>full width</div>
</Container>`}>
            <div style={full}>
              <Container width="full">
                <LayoutBox tall>full width</LayoutBox>
              </Container>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c("width"), c("'page' | 'full'"), c("page"), "Maximum width."],
            [c("as"), c("ElementType"), c("div"), "The element, like main."],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
