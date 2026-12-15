import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Textarea } from '../../../components/atoms/Textarea/Textarea.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { FormControl } from '../../../components/molecules/FormControl/FormControl.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const TEXTAREA = "import { Textarea } from './components/atoms/Textarea/Textarea.tsx'"
const FORM_CONTROL = "import { FormControl } from './components/molecules/FormControl/FormControl.tsx'"
const frame = { width: '100%', maxWidth: '20rem' }
const LONG = 'Line of text\n'.repeat(10)

export function TextareaOverviewPage() {
  return (
    <ComponentPage
      name="Textarea"
      slug="textarea"
      description="Textarea is used to set a value that is multiple lines of text"
      status="Ready"
      source="src/components/atoms/Textarea"
      storybookId="atoms-textarea"
    >
      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <CodeExample
            imports={[TEXTAREA, FORM_CONTROL]}
            name="DefaultTextarea"
            code={`<FormControl>
  <FormControl.Label>Label</FormControl.Label>
  <Textarea />
</FormControl>`}
          >
            <div style={frame}>
              <FormControl>
                <FormControl.Label>Label</FormControl.Label>
                <Textarea />
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="resize" title="Resize behavior">
          <p>
            By default, people can drag the corner to change the height. {c('resize')} can turn that off with {c('none')}, or
            allow {c('both')} directions or only {c('horizontal')}. With {c('autoSize')}, the box follows the text and the
            handle is hidden.
          </p>
          <CodeExample imports={[TEXTAREA]} name="TextareaResize" code={`<Textarea resize="none" aria-label="Notes" />`}>
            <div style={frame}>
              <Textarea resize="none" aria-label="Notes" />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="width" title="Width">
          <p>
            The Textarea fills the width of its parent, like the TextInput. To make it narrower, limit the width of the
            container, as the examples on this page do.
          </p>
        </DocsSubsection>

        <DocsSubsection id="height" title="Height">
          <p>
            {c('rows')} sets how many lines are visible. The default is 3. The text that does not fit scrolls. {c('minHeight')}
            {' '}and {c('maxHeight')} limit how far people can resize it, and are in rem.
          </p>
          <CodeExample
            imports={[TEXTAREA]}
            name="TextareaHeight"
            code={`<Textarea rows={6} aria-label="Notes" />
<Textarea minHeight="6rem" maxHeight="10rem" aria-label="Notes" />`}
          >
            <div style={{ ...frame, display: 'grid', gap: '0.75rem' }}>
              <Textarea rows={6} aria-label="Notes, six rows" />
              <Textarea minHeight="6rem" maxHeight="10rem" defaultValue={LONG} aria-label="Notes, with a limited height" />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="auto-size" title="Auto size">
          <p>
            With {c('autoSize')}, the box grows with the text instead of scrolling. Always set a {c('maxHeight')}, so a long
            text does not push the rest of the page away. Past it, the box scrolls.
          </p>
          <CodeExample imports={[TEXTAREA]} name="AutoSizeTextarea" code={`<Textarea autoSize rows={1} maxHeight="10rem" aria-label="Comment" />`}>
            <div style={frame}>
              <Textarea autoSize rows={1} maxHeight="10rem" aria-label="Comment" placeholder="Type, and the box grows" />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="character-limit" title="Character limit">
          <p>
            {c('characterLimit')} shows how many characters are left under the box. It does not stop the typing: past the
            limit, the count turns red and says how many characters are over, and the field is marked as invalid. Screen
            readers hear the count after a short pause, not on every key.
          </p>
          <CodeExample
            imports={[TEXTAREA, FORM_CONTROL]}
            name="TextareaCharacterLimit"
            code={`<FormControl>
  <FormControl.Label>Bio</FormControl.Label>
  <Textarea characterLimit={40} />
</FormControl>`}
          >
            <div style={frame}>
              <FormControl>
                <FormControl.Label>Bio</FormControl.Label>
                <Textarea characterLimit={40} defaultValue="A short bio for the profile page" />
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="required" title="Required">
          <p>The {c('required')} goes on the FormControl. The label gets an asterisk and the field gets the attribute.</p>
          <CodeExample
            imports={[TEXTAREA, FORM_CONTROL]}
            name="RequiredTextarea"
            code={`<FormControl required>
  <FormControl.Label>Label</FormControl.Label>
  <Textarea />
</FormControl>`}
          >
            <div style={frame}>
              <FormControl required>
                <FormControl.Label>Label</FormControl.Label>
                <Textarea />
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="caption" title="With a caption">
          <CodeExample
            imports={[TEXTAREA, FORM_CONTROL]}
            name="TextareaWithCaption"
            code={`<FormControl>
  <FormControl.Label>Label</FormControl.Label>
  <Textarea />
  <FormControl.Caption>This is a caption</FormControl.Caption>
</FormControl>`}
          >
            <div style={frame}>
              <FormControl>
                <FormControl.Label>Label</FormControl.Label>
                <Textarea />
                <FormControl.Caption>This is a caption</FormControl.Caption>
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="validation" title="With a validation message">
          <p>
            {c('FormControl.Validation')} shows the message and colors the border. {c('variant="danger"')} is the error and{' '}
            {c('variant="success"')} is the success.
          </p>
          <CodeExample
            imports={[TEXTAREA, FORM_CONTROL]}
            name="TextareaWithValidation"
            code={`<FormControl>
  <FormControl.Label>Label</FormControl.Label>
  <Textarea />
  <FormControl.Validation variant="danger">Something went wrong</FormControl.Validation>
</FormControl>

<FormControl>
  <FormControl.Label>Label</FormControl.Label>
  <Textarea />
  <FormControl.Validation variant="success">Saved</FormControl.Validation>
</FormControl>`}
          >
            <div style={{ ...frame, display: 'grid', gap: '1rem' }}>
              <FormControl>
                <FormControl.Label>Label</FormControl.Label>
                <Textarea />
                <FormControl.Validation variant="danger">Something went wrong</FormControl.Validation>
              </FormControl>
              <FormControl>
                <FormControl.Label>Label</FormControl.Label>
                <Textarea />
                <FormControl.Validation variant="success">Saved</FormControl.Validation>
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('rows'), c('number'), c('3'), 'How many lines are visible.'],
            [c('resize'), c("'none' | 'both' | 'horizontal' | 'vertical'"), c('vertical'), 'Which directions people can resize the box in.'],
            [c('autoSize'), c('boolean'), c('false'), 'The box grows with the text. Use it with maxHeight.'],
            [c('minHeight'), c('string'), '', 'The minimum height, in rem, like 6rem.'],
            [c('maxHeight'), c('string'), '', 'The maximum height, in rem, like 16rem. The text beyond it scrolls.'],
            [c('characterLimit'), c('number'), '', 'The most characters. Shows how many are left, or how many are over.'],
            [c('validationStatus'), c("'error' | 'success'"), '', 'Colors the border. The message comes from FormControl.Validation.'],
            [c('ref'), c('Ref<HTMLTextAreaElement>'), '', 'The textarea.'],
          ]}
        />
        <p>
          It also takes the props of a native {c('textarea')}, like {c('placeholder')}, {c('value')}, {c('disabled')} and{' '}
          {c('onChange')}. {c('required')} and {c('disabled')} can come from the FormControl.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
