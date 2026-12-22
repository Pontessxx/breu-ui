import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function CodeAccessibilityPage() {
  return (
    <ComponentPage
      name="Code"
      slug="code"
      description="Code shows a short piece of code or a technical name, inside a text"
      status="Ready"
      source="src/components/atoms/Code"
      storybookId="atoms-code"
    >
      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>It is a real {c('code')} element, so assistive technology knows it is code.</li>
          <li>It is not interactive, so it is not in the tab order.</li>
          <li>The text keeps the contrast of the text around it.</li>
        </ul>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li><b>Do not carry the meaning in the look alone.</b> The sentence has to say what the code is: “the {c('showLabel')} prop”.</li>
          <li><b>Keep it short.</b> A long value read character by character is hard to follow. For long code, use {c('CodeBlock')} and explain it in the text.</li>
          <li><b>Do not rely on the font to separate words.</b> People who change the font in the browser lose the fixed width.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
