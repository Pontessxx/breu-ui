import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeBlock } from '../../../components/atoms/CodeBlock/CodeBlock.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function CodeBlockGuidelinesPage() {
  return (
    <ComponentPage
      name="CodeBlock"
      slug="codeblock"
      description="CodeBlock shows several lines of code, with a button to copy them"
      status="Ready"
      source="src/components/atoms/CodeBlock"
      storybookId="atoms-codeblock"
    >
      <DocsSection id="anatomy" title="Anatomy">
        <DocsTable
          columns={['Part', 'Description']}
          rows={[
            ['Bar', 'The top strip, with the title and the copy button.'],
            ['Title', 'Optional. The name of the file or of the language.'],
            ['Copy button', 'Copies the whole code. It says when it copied, and when it could not.'],
            ['Code', 'The lines, in a fixed-width font. It scrolls sideways when a line is long.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="when" title="When to use it">
        <ul>
          <li>For code that people will copy and run: a command, a snippet, a configuration.</li>
          <li>For code of two or more lines. For a name or a value inside a sentence, use {c('Code')}.</li>
          <li>For code next to a live example, with the source, use a {c('CodeExample')}.</li>
        </ul>
        <DoDont
          do="Use CodeBlock for several lines that people copy."
          dont="Do not use CodeBlock for one word inside a sentence."
          doSample={<CodeBlock>{'npm install\nnpm run dev'}</CodeBlock>}
          dontSample={<div>Pass the <CodeBlock>{'amount'}</CodeBlock> prop.</div>}
        />
      </DocsSection>

      <DocsSection id="content" title="Content">
        <ul>
          <li><b>Show only what matters.</b> Cut the lines that do not help. A short, complete snippet is easier to copy and to read.</li>
          <li><b>Give it a title</b> when the place matters, like the name of the file.</li>
          <li><b>Do not put a prompt symbol</b> (like <Code>$</Code>) before commands: it would be copied too.</li>
          <li><b>Do not use it for secrets.</b> Anything shown can be copied by anyone.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
