import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { TextInputWithTokens } from '../../../components/molecules/TextInputWithTokens/TextInputWithTokens.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const frame = { width: '100%', maxWidth: '20rem' }
const tokens = (words: string[]) => words.map((text) => ({ id: text, text }))

export function TextInputWithTokensGuidelinesPage() {
  return (
    <ComponentPage
      name="TextInputWithTokens"
      slug="textinputwithtokens"
      description="TextInputWithTokens is an input for a value that is a list"
      status="Experimental"
      source="src/components/molecules/TextInputWithTokens"
      storybookId="molecules-textinputwithtokens"
    >
      <DocsSection id="anatomy" title="Anatomy">
        <p>
          It is the same box as a TextInput, but the value is a list. The chosen items are tokens inside the box, and the text
          field comes after them.
        </p>
        <DocsTable
          columns={['Part', 'Description']}
          rows={[
            ['Box', 'The border, the background and the focus ring. They belong to the whole field, not to the text.'],
            ['Tokens', 'One for each value in tokens. Each has a text and, when it can be removed, a × button.'],
            ['Text field', 'Where the next value is typed. It takes the rest of the line.'],
            ['+N', 'Only with visibleTokenCount: how many tokens are hidden while the field has no focus.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="options" title="Options">
        <p>
          It has the same options as the TextInput: sizes, validation, disabled and {c('placeholder')}. It adds four for the
          tokens: {c('preventTokenWrapping')}, {c('maxHeight')}, {c('visibleTokenCount')} and {c('hideTokenRemoveButtons')}.
        </p>
      </DocsSection>

      <DocsSection id="interactions" title="Interactions">
        <DocsSubsection id="focus" title="Move focus between tokens">
          <p>Tab goes to the text field. From there, the arrow keys move focus to the tokens.</p>
          <DocsTable
            columns={['Key', 'Where', 'Action']}
            rows={[
              [c('Left Arrow'), 'Text field, caret at the start', 'Moves focus to the last token.'],
              [c('Left Arrow'), 'A token', 'Moves focus to the token before.'],
              [c('Right Arrow'), 'A token', 'Moves focus to the next token, or to the text field after the last one.'],
              [c('Tab'), 'Anywhere', 'Moves focus out of the field, or to the next remove button.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="remove" title="Remove tokens">
          <p>
            Clicking the × of a token calls {c('onTokenRemove')} with its {c('id')}. In an empty text field, Backspace does the
            same for the last token. The text field keeps the focus, so people can keep deleting or start typing.
          </p>
          <p>
            Unlike the Primer component, Backspace does not put the removed text back in the field. It only removes the token,
            so a key press never changes what is typed. The field does not keep the list: you remove the token from{' '}
            {c('tokens')}.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="content" title="Content">
        <DoDont
          do="Keep each token short, with one word or two."
          dont="Do not put a sentence in a token. It cuts off, and it is hard to scan."
          doSample={
            <div style={frame}>
              <TextInputWithTokens aria-label="Do tags" tokens={tokens(['react', 'css'])} onTokenRemove={() => {}} />
            </div>
          }
          dontSample={
            <div style={frame}>
              <TextInputWithTokens
                aria-label="Dont tags"
                tokens={tokens(['we need to fix the focus ring on the login form'])}
                onTokenRemove={() => {}}
              />
            </div>
          }
        />
      </DocsSection>

      <DocsSection id="long-lists" title="Long lists">
        <ul>
          <li>Let the tokens wrap, so every value is visible, and set a {c('maxHeight')} so the field does not take the page.</li>
          <li>Use {c('preventTokenWrapping')} only in a tight space, like a filter bar. It hides values behind a scroll.</li>
          <li>Use {c('visibleTokenCount')} when the summary is enough while people are not editing.</li>
        </ul>
      </DocsSection>

      <DocsSection id="status" title="Status">
        <p>
          The Primer version of this component is deprecated, and its page says it should not be used until the accessibility
          issues are solved. The Breu one is a proposal that tries to avoid them, as the accessibility page explains, but it was
          not tested with screen readers yet. For a field that suggests values, prefer the tokens of the {c('Autocomplete')}.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
