import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function CodeGuidelinesPage() {
  return (
    <ComponentPage
      name="Code"
      slug="code"
      description="Code shows a short piece of code or a technical name, inside a text"
      status="Ready"
      source="src/components/atoms/Code"
      storybookId="atoms-code"
    >
      <DocsSection id="when" title="When to use it">
        <ul>
          <li>For anything that people have to type or find exactly: a prop, a token, a file name, a command, a value.</li>
          <li>For one line. For several lines, use {c('CodeBlock')}, which also has a button to copy.</li>
          <li>Not to give a word emphasis. For that, use bold or italic.</li>
        </ul>
        <DoDont
          do="Use Code for a name that has to be exact."
          dont="Do not use Code to highlight an ordinary word."
          doSample={<p style={{ margin: 0 }}>Set <Code size="md">showLabel</Code> to show the label.</p>}
          dontSample={<p style={{ margin: 0 }}>This is a <Code size="md">very</Code> important field.</p>}
        />
      </DocsSection>

      <DocsSection id="content" title="Content">
        <ul>
          <li><b>Write exactly what people have to type,</b> with the same capital letters and symbols.</li>
          <li><b>Keep it short.</b> It does not wrap inside the word, so a long value pushes the line.</li>
          <li><b>Do not put quotes around it.</b> The font already sets it apart.</li>
          <li><b>Pick the size from where it is.</b> {c('md')} in a paragraph, and {c('sm')} in a table or a dense list.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
