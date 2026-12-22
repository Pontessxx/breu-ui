import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function CodeBlockAccessibilityPage() {
  return (
    <ComponentPage
      name="CodeBlock"
      slug="codeblock"
      description="CodeBlock shows several lines of code, with a button to copy them"
      status="Ready"
      source="src/components/atoms/CodeBlock"
      storybookId="atoms-codeblock"
    >
      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>The code is a {c('pre')} with a {c('code')} inside, so it keeps its line breaks and is read as code.</li>
          <li>The {c('pre')} is a stop in the tab order ({c('tabindex="0"')}), so people who use the keyboard can scroll a long line with the arrow keys.</li>
          <li>The copy button is a real {c('button')}. Its name is “Copy” followed by the text, and it changes to “Copied” or “Could not copy”.</li>
          <li>The icon of the button is hidden from assistive technology, and the button has a visible focus ring.</li>
        </ul>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li><b>Do not rely on the color of the code to carry meaning.</b> The block has no syntax color, and anything you add has to keep its contrast.</li>
          <li><b>Keep lines short</b> so people on small screens do not have to scroll much.</li>
          <li><b>Put an explanation next to the block.</b> A screen reader reads the code character by character, which is hard to follow without context.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Description']}
          rows={[
            ['Tab', 'Moves focus to the copy button, then to the code.'],
            ['Enter, Space', 'On the copy button, copies the code.'],
            ['Arrow keys', 'On the code, scroll it.'],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
