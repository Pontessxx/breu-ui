import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { FormControl } from '../../../components/molecules/FormControl/FormControl.tsx'
import { TextInputWithTokens, type TextInputToken } from '../../../components/molecules/TextInputWithTokens/TextInputWithTokens.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { TextInputWithTokens, type TextInputToken } from './components/molecules/TextInputWithTokens/TextInputWithTokens.tsx'"
const FORM_CONTROL = "import { FormControl } from './components/molecules/FormControl/FormControl.tsx'"
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']

const frame = { width: '100%', maxWidth: '20rem' }

/** Os exemplos funcionam de verdade: tirar um token o remove da lista. */
function Demo({ count = 4, label = true, labelText = 'Default label', ...props }: { count?: number; label?: boolean; labelText?: string } & Partial<React.ComponentProps<typeof TextInputWithTokens>>) {
  const [tokens, setTokens] = useState<TextInputToken[]>(WORDS.slice(0, count).map((text, id) => ({ id, text })))
  const field = <TextInputWithTokens {...props} tokens={tokens} onTokenRemove={(id) => setTokens(tokens.filter((token) => token.id !== id))} />
  if (!label) return <div style={frame}>{field}</div>
  return (
    <div style={frame}>
      <FormControl>
        <FormControl.Label>{labelText}</FormControl.Label>
        {field}
      </FormControl>
    </div>
  )
}

const REACT = "import { useState } from 'react'"
const TYPE = "import type { TextInputToken } from './components/molecules/TextInputWithTokens/TextInputWithTokens.tsx'"
const REMOVE = 'onTokenRemove={(id) => setTokens(tokens.filter((token) => token.id !== id))}'

/** O estado dos exemplos, como o produto o escreveria. */
const setup = (n: number) =>
  `const [tokens, setTokens] = useState<TextInputToken[]>([\n${WORDS.slice(0, n)
    .map((w, i) => `  { id: ${i}, text: '${w}' },`)
    .join('\n')}\n])`

export function TextInputWithTokensOverviewPage() {
  return (
    <ComponentPage
      name="TextInputWithTokens"
      slug="textinputwithtokens"
      description="TextInputWithTokens is an input for a value that is a list"
      status="Experimental"
      source="src/components/molecules/TextInputWithTokens"
      storybookId="molecules-textinputwithtokens"
    >
      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li>
            Use it for lists where people add or remove items, but do not edit an item in place. To edit, remove the token and
            type it again.
          </li>
          <li>
            To suggest values while people type, use the tokens of the {c('Autocomplete')}. It has the same field, plus the
            list of suggestions, and it is the better choice for most cases.
          </li>
          <li>
            Always give the field a visible name with a {c('FormControl')}, and say in the caption how to add an item.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            {c('tokens')} is the list, with an {c('id')} and a {c('text')} for each value. The field shows a × on every token and
            calls {c('onTokenRemove')} with the {c('id')} when it is clicked. Backspace in an empty field does the same for the
            last token. The list is yours: remove the token from it, and the field updates.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, TYPE, FORM_CONTROL]}
            name="DefaultTextInputWithTokens"
            setup={setup(4)}
            code={`<FormControl>
  <FormControl.Label>Default label</FormControl.Label>
  <TextInputWithTokens
    tokens={tokens}
    ${REMOVE}
  />
</FormControl>`}
          >
            <Demo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="sizes" title="Sizes">
          <p>
            {c('controlSize')} sets the height and the text, from {c('sm')} to {c('xl')}. The default is {c('md')}. The tokens
            follow the size.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, TYPE, FORM_CONTROL]}
            name="TextInputWithTokensSizes"
            setup={setup(2)}
            code={['sm', 'md', 'lg', 'xl']
              .map(
                (size) => `<FormControl>
  <FormControl.Label>${size}</FormControl.Label>
  <TextInputWithTokens
    controlSize="${size}"
    tokens={tokens}
    ${REMOVE}
  />
</FormControl>`,
              )
              .join('\n')}
          >
            <div style={{ ...frame, display: 'grid', gap: '1rem' }}>
              {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
                <Demo key={size} count={2} labelText={size} controlSize={size} />
              ))}
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="prevent-wrapping" title="Prevent wrapping">
          <p>
            Tokens wrap to a new line by default. {c('preventTokenWrapping')} keeps them on one line, and the field scrolls
            sideways.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, TYPE]}
            name="TextInputWithTokensNoWrap"
            setup={setup(10)}
            code={`<TextInputWithTokens
  preventTokenWrapping
  aria-label="Tags"
  tokens={tokens}
  ${REMOVE}
/>`}
          >
            <Demo count={10} label={false} preventTokenWrapping aria-label="Tags" />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="max-height" title="With a max height">
          <p>
            When the tokens wrap, set a {c('maxHeight')} in rem. The rows that do not fit scroll inside the field.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, TYPE]}
            name="TextInputWithTokensMaxHeight"
            setup={setup(10)}
            code={`<TextInputWithTokens
  maxHeight="4rem"
  aria-label="Tags"
  tokens={tokens}
  ${REMOVE}
/>`}
          >
            <Demo count={10} label={false} maxHeight="4rem" aria-label="Tags" />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="truncated" title="Truncated list">
          <p>
            {c('visibleTokenCount')} limits how many tokens show while the field is not focused. The others become a count,
            like +6. When the field gets focus, all of them come back.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, TYPE]}
            name="TextInputWithTokensTruncated"
            setup={setup(10)}
            code={`<TextInputWithTokens
  visibleTokenCount={4}
  aria-label="Tags"
  tokens={tokens}
  ${REMOVE}
/>`}
          >
            <Demo count={10} label={false} visibleTokenCount={4} aria-label="Tags" />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="validation" title="Validation">
          <p>
            {c('validationStatus')} changes the border to red or green. The message comes from the{' '}
            {c('FormControl.Validation')}.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, TYPE, FORM_CONTROL]}
            name="TextInputWithTokensValidation"
            setup={setup(2)}
            code={`<FormControl>
  <FormControl.Label>Tags</FormControl.Label>
  <TextInputWithTokens validationStatus="error" tokens={tokens} ${REMOVE} />
  <FormControl.Validation variant="danger">Add at least three tags.</FormControl.Validation>
</FormControl>`}
          >
            <div style={frame}>
              <FormControl>
                <FormControl.Label>Tags</FormControl.Label>
                <Demo count={2} label={false} validationStatus="error" />
                <FormControl.Validation variant="danger">Add at least three tags.</FormControl.Validation>
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('tokens'), c('{ id: string | number; text: string }[]'), '', 'The values already chosen. Each one is a token in the field.'],
            [c('onTokenRemove'), c('(id: string | number) => void'), '', 'Called with the id of a token, when its × is clicked or Backspace removes the last one.'],
            [c('hideTokenRemoveButtons'), c('boolean'), c('false'), 'Takes the × off the tokens. The list is only read, and Backspace removes nothing.'],
            [c('controlSize'), c("'sm' | 'md' | 'lg' | 'xl'"), c('md'), 'The height and the text. The tokens follow it.'],
            [c('preventTokenWrapping'), c('boolean'), c('false'), 'Keeps the tokens on one line, with a horizontal scroll.'],
            [c('maxHeight'), c('string'), '', 'The maximum height, in rem. What goes beyond it scrolls.'],
            [c('visibleTokenCount'), c('number'), '', 'How many tokens show without focus. The others become +N.'],
            [c('validationStatus'), c("'error' | 'success'"), '', 'Colors the border. The message comes from FormControl.Validation.'],
            [c('ref'), c('Ref<HTMLInputElement>'), '', 'The text field inside.'],
          ]}
        />
        <p>It also takes the props of a TextInput, such as {c('placeholder')}, {c('value')} and {c('onChange')}.</p>
      </DocsSection>
    </ComponentPage>
  )
}
