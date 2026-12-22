import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { Code } from './components/atoms/Code/Code.tsx'"

export function CodeOverviewPage() {
  return (
    <ComponentPage
      name="Code"
      slug="code"
      description="Code shows a short piece of code or a technical name, inside a text"
      status="Ready"
      source="src/components/atoms/Code"
      storybookId="atoms-code"
    >
      <p>
        Code marks a short piece of code on one line, like the name of a prop, a token or a command, in a fixed-width font. It
        sits inside a sentence. For code over several lines, use {c('CodeBlock')}.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <CodeExample imports={[IMPORT]} name="DefaultCode" code={`<Code>--color-bg-hover</Code>`}>
            <Code>--color-bg-hover</Code>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="size" title="Size">
          <p>
            {c('sm')} is the default and fits dense places, like a table. {c('md')} matches the size of a paragraph.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="CodeSizes"
            code={`<p>The token <Code size="md">--color-bg-hover</Code> is used for hover.</p>`}
          >
            <p style={{ margin: 0 }}>
              The token <Code size="md">--color-bg-hover</Code> is used for hover.
            </p>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('children'), c('ReactNode'), 'Required', 'The code, on one line.'],
            [c('size'), c("'sm' | 'md'"), c("'sm'"), 'Text size. sm is for dense places, such as a table.'],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
