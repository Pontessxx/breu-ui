import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function CopyButtonAccessibilityPage() {
  return (
    <ComponentPage
      name="CopyButton"
      slug="copybutton"
      description="CopyButton copies a text to the clipboard and says how it went"
      status="Ready"
      source="src/components/atoms/CopyButton"
      storybookId="atoms-copybutton"
    >
      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>It is a real {c('button')}, so it is in the tab order and works with Enter and Space.</li>
          <li>The name says what it copies: “Copy” followed by the text, or by the {c('label')}. It does not change after the click.</li>
          <li>The result goes to a hidden {c('role="status"')} message, “Copied” or “Could not copy”, so a screen reader announces it without moving the focus.</li>
          <li>The result is shown by the icon too, and not by color alone: a check, or a warning triangle.</li>
          <li>The icon is hidden from assistive technology.</li>
          <li>It has a visible focus ring.</li>
        </ul>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li><b>Pass {c('label')} for a long value.</b> Without it the name carries the whole text, which is long to hear.</li>
          <li><b>Do not use it alone for what only the clipboard holds.</b> People need another way to get the value.</li>
          <li><b>Do not repeat the result.</b> The component already says “Copied”. A second message would be read twice.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Description']}
          rows={[['Enter, Space', 'Copies the text.'], ['Tab', 'Moves focus to the button, and out of it.']]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
