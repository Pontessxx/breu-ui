import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeBlock } from '../../../components/atoms/CodeBlock/CodeBlock.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { CodeBlock } from './components/atoms/CodeBlock/CodeBlock.tsx'"
const SAMPLE = 'const total = items.reduce((sum, item) => sum + item.amount, 0)\nconsole.log(total)'

export function CodeBlockOverviewPage() {
  return (
    <ComponentPage
      name="CodeBlock"
      slug="codeblock"
      description="CodeBlock shows several lines of code, with a button to copy them"
      status="Ready"
      source="src/components/atoms/CodeBlock"
      storybookId="atoms-codeblock"
    >
      <p>
        CodeBlock shows code that goes over several lines, in a fixed-width font, with a button that copies it all. For a short
        piece of code inside a sentence, use {c('Code')}.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            The code is the text inside, as a string. A line break at the start or at the end is removed, so a template literal
            can start on its own line.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="DefaultCodeBlock"
            code={`<CodeBlock>{\`const total = items.reduce((sum, item) => sum + item.amount, 0)
console.log(total)\`}</CodeBlock>`}
          >
            <div style={{ width: '100%' }}>
              <CodeBlock>{SAMPLE}</CodeBlock>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="title" title="With a title">
          <p>
            {c('title')} shows the name of the file or of the language at the top. It tells people where the code goes.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="CodeBlockWithTitle"
            code={`<CodeBlock title="total.ts">{\`const total = items.reduce((sum, item) => sum + item.amount, 0)
console.log(total)\`}</CodeBlock>`}
          >
            <div style={{ width: '100%' }}>
              <CodeBlock title="total.ts">{SAMPLE}</CodeBlock>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="long-lines" title="Long lines">
          <p>
            A line that does not fit does not wrap. The block scrolls sideways, and it can be reached with the keyboard.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('children'), c('string'), 'Required', 'The code, across several lines. A line break at the start and at the end is removed.'],
            [c('title'), c('string'), '–', 'The name of the file or the language, shown at the top.'],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
