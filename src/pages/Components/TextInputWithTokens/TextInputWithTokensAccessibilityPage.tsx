import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function TextInputWithTokensAccessibilityPage() {
  return (
    <ComponentPage
      name="TextInputWithTokens"
      slug="textinputwithtokens"
      description="TextInputWithTokens is an input for a value that is a list"
      status="Experimental"
      source="src/components/molecules/TextInputWithTokens"
      storybookId="molecules-textinputwithtokens"
    >
      <p>
        The Primer component is deprecated, and its page lists problems for people who use a keyboard, voice control or a screen
        reader: the tokens are reached only with the arrow keys and only when the caret is at the start, nothing says that the
        field has tokens, and in JAWS and NVDA the reader leaves forms mode after a token gets focus. The Breu component works on
        the first two. The third depends on the screen reader, and it was not tested.
      </p>

      <DocsSection id="known-issues" title="Known issues">
        <DocsTable
          columns={['Issue', 'In Breu']}
          rows={[
            ['The tokens are reached only with the arrow keys, at the start of the field.', 'Same. But every × is also a button in the Tab order, so keyboard and voice control users do not need the arrows.'],
            ['Nothing says that the field has tokens.', 'The field is described by “N selected”, with the keys that reach them. The tokens are a list named “Selected values”.'],
            ['In JAWS and NVDA, the reader leaves forms mode when a token gets focus.', 'Not solved, and not tested. Moving to a button can still change the mode. Test it before shipping.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>The tokens are a {c('list')} with the name “Selected values”, and each token is a list item.</li>
          <li>
            Each × is a real {c('button')} with the name “Remove” plus the text of the token, and it has its own focus ring.
          </li>
          <li>
            The text field has {c('aria-describedby')} pointing to a hidden text with the count of tokens and the keys. It is
            read after the label.
          </li>
          <li>Inside a FormControl, the label, the caption and the validation are linked as in a TextInput.</li>
          <li>An error sets {c('aria-invalid="true"')}, and the red border comes from it.</li>
          <li>With {c('visibleTokenCount')}, the hidden tokens are not in the page until the field has focus.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Action']}
          rows={[
            [c('Tab'), 'Moves focus to the text field, then through the remove buttons.'],
            [c('Left Arrow'), 'In the text field, with the caret at the start: goes to the last token. On a token: goes to the one before.'],
            [c('Right Arrow'), 'On a token: goes to the next one, or back to the text field.'],
            [c('Backspace'), 'In an empty text field: removes the last token.'],
            [c('Enter'), 'Or Space, on a × button: removes that token.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Always have a visible label.</b> Use a FormControl, or {c('aria-label')} when visible text already names the field.
          </li>
          <li>
            <b>Say how to add an item.</b> Put it in the caption, as “Type a tag and press Enter”. The component only shows the
            tokens. Adding is up to you.
          </li>
          <li>
            <b>Tell what changed.</b> After a token is removed, focus stays in the text field. If the change matters, announce it
            in a status message, like “react removed”.
          </li>
          <li>
            <b>Give each token a unique text.</b> The name of its × button comes from it.
          </li>
          <li>
            <b>Test with a screen reader</b> before using it in a product, at least NVDA and VoiceOver.
          </li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
