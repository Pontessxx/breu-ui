import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Select } from '../../../components/atoms/Select/Select.tsx'
import { TextInput } from '../../../components/atoms/TextInput/TextInput.tsx'
import { Textarea } from '../../../components/atoms/Textarea/Textarea.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsExample } from '../../../components/molecules/DocsExample/DocsExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { FormControl } from '../../../components/molecules/FormControl/FormControl.tsx'
import { ShowcaseItem } from '../../../components/molecules/ShowcaseItem/ShowcaseItem.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const FORM_CONTROL = "import { FormControl } from './components/molecules/FormControl/FormControl.tsx'"
const TEXT_INPUT = "import { TextInput } from './components/atoms/TextInput/TextInput.tsx'"

export function FormControlOverviewPage() {
  return (
    <ComponentPage
      name="FormControl"
      slug="formcontrol"
      description="FormControl shows a labelled field and, optionally, a caption and a validation message, all linked to each other"
      status="Ready"
      source="src/components/molecules/FormControl"
      storybookId="molecules-formcontrol"
    >
      <p>
        Use FormControl whenever you collect input. It does not draw an input: it wraps one. It adds the label, the required
        mark, the caption and the validation message around a field, and links them to it, so you do not pass ids or ARIA
        attributes. The field inside (a {c('TextInput')}, {c('Textarea')}, {c('Select')} or {c('Autocomplete.Input')}) reads
        them from the FormControl.
      </p>

      <DocsSection id="formcontrol-and-textinput" title="FormControl and TextInput">
        <p>
          They are different pieces, and they work together. The {c('TextInput')} is the box where people type. The{' '}
          {c('FormControl')} is what is around the box.
        </p>
        <DocsTable
          columns={['Aspect', 'FormControl', 'TextInput']}
          rows={[
            ['What it is', 'The label, caption and message around a field', 'The input box'],
            ['Draws', 'Label, asterisk, caption, validation message', 'Border, value, placeholder, icons, button'],
            ['Works alone', 'No: it needs a field inside', 'Yes, but it has no label, so pass aria-label'],
            ['Works with', 'TextInput, Textarea, Select, Autocomplete', 'Any form, with or without FormControl'],
          ]}
        />
        <DocsExample layout="row">
          <ShowcaseItem title="TextInput alone" caption="Only the box">
            <div style={{ width: '100%', maxWidth: '16rem' }}>
              <TextInput aria-label="Name" defaultValue="Mona Lisa" />
            </div>
          </ShowcaseItem>
          <ShowcaseItem title="Inside a FormControl" caption="Label, caption and message, all linked">
            <FormControl required>
              <FormControl.Label>Name</FormControl.Label>
              <TextInput defaultValue="Mona Lisa" />
              <FormControl.Caption>This will be publicly visible</FormControl.Caption>
            </FormControl>
          </ShowcaseItem>
        </DocsExample>
      </DocsSection>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Put a {c('FormControl.Label')} and a field inside the {c('FormControl')}. The label is linked to the field, so a
            click on it focuses the field.
          </p>
          <CodeExample
            imports={[FORM_CONTROL, TEXT_INPUT]}
            name="DefaultFormControl"
            code={`<FormControl>
  <FormControl.Label>Name</FormControl.Label>
  <TextInput />
</FormControl>`}
          >
            <FormControl>
              <FormControl.Label>Name</FormControl.Label>
              <TextInput />
            </FormControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="required" title="Required field">
          <p>
            Set {c('required')} on the FormControl. The label gets an asterisk, and the field gets the {c('required')}{' '}
            attribute, so the screen and the code say the same thing.
          </p>
          <CodeExample
            imports={[FORM_CONTROL, TEXT_INPUT]}
            name="RequiredFormControl"
            code={`<FormControl required>
  <FormControl.Label>Name</FormControl.Label>
  <TextInput />
</FormControl>`}
          >
            <FormControl required>
              <FormControl.Label>Name</FormControl.Label>
              <TextInput />
            </FormControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="caption-and-validation" title="With a caption and a validation message">
          <p>
            {c('FormControl.Caption')} adds context. {c('FormControl.Validation')} gives the result of the check. Both are
            linked to the field by {c('aria-describedby')}. With a {c('danger')} validation, the field also gets{' '}
            {c('aria-invalid')} and the red border.
          </p>
          <CodeExample
            imports={[FORM_CONTROL, TEXT_INPUT]}
            name="FormControlWithValidation"
            code={`<FormControl required>
  <FormControl.Label>Name</FormControl.Label>
  <TextInput defaultValue="Mona L!$a" />
  <FormControl.Caption>This will be publicly visible</FormControl.Caption>
  <FormControl.Validation variant="danger">Names may not contain symbols</FormControl.Validation>
</FormControl>`}
          >
            <FormControl required>
              <FormControl.Label>Name</FormControl.Label>
              <TextInput defaultValue="Mona L!$a" />
              <FormControl.Caption>This will be publicly visible</FormControl.Caption>
              <FormControl.Validation variant="danger">Names may not contain symbols</FormControl.Validation>
            </FormControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="success" title="Success">
          <p>Use {c('variant="success"')} to confirm a value, like a name that is free. It does not change the field.</p>
          <CodeExample
            imports={[FORM_CONTROL, TEXT_INPUT]}
            name="FormControlSuccess"
            code={`<FormControl>
  <FormControl.Label>Project name</FormControl.Label>
  <TextInput defaultValue="breu-ui" />
  <FormControl.Validation variant="success">This name is available</FormControl.Validation>
</FormControl>`}
          >
            <FormControl>
              <FormControl.Label>Project name</FormControl.Label>
              <TextInput defaultValue="breu-ui" />
              <FormControl.Validation variant="success">This name is available</FormControl.Validation>
            </FormControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="disabled" title="Disabled">
          <p>{c('disabled')} on the FormControl turns off the field inside it.</p>
          <CodeExample
            imports={[FORM_CONTROL, TEXT_INPUT]}
            name="DisabledFormControl"
            code={`<FormControl disabled>
  <FormControl.Label>Name</FormControl.Label>
  <TextInput defaultValue="Mona Lisa" />
</FormControl>`}
          >
            <FormControl disabled>
              <FormControl.Label>Name</FormControl.Label>
              <TextInput defaultValue="Mona Lisa" />
            </FormControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="visually-hidden" title="Visually hidden label">
          <p>
            When another text already names the field, like a heading or a button beside it, use {c('visuallyHidden')}. The
            label leaves the screen, but a screen reader still reads it. Do not remove the label.
          </p>
          <CodeExample
            imports={[FORM_CONTROL, TEXT_INPUT]}
            name="HiddenLabelFormControl"
            code={`<FormControl>
  <FormControl.Label visuallyHidden>Search</FormControl.Label>
  <TextInput placeholder="Search" />
</FormControl>`}
          >
            <FormControl>
              <FormControl.Label visuallyHidden>Search</FormControl.Label>
              <TextInput placeholder="Search" />
            </FormControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="other-fields" title="With other fields">
          <p>It works the same with a Textarea, a Select and an Autocomplete.</p>
          <CodeExample
            imports={[FORM_CONTROL, "import { Select } from './components/atoms/Select/Select.tsx'", "import { Textarea } from './components/atoms/Textarea/Textarea.tsx'"]}
            name="FormControlFields"
            code={`<FormControl>
  <FormControl.Label>Timezone</FormControl.Label>
  <Select defaultValue="est">
    <Select.Option value="est">(UTC-05:00) Eastern Time</Select.Option>
  </Select>
</FormControl>

<FormControl>
  <FormControl.Label>Bio</FormControl.Label>
  <Textarea placeholder="Tell us a little bit about yourself" />
</FormControl>`}
          >
            <div style={{ display: 'grid', gap: '1rem', width: '100%', maxWidth: '20rem' }}>
              <FormControl>
                <FormControl.Label>Timezone</FormControl.Label>
                <Select defaultValue="est">
                  <Select.Option value="est">(UTC-05:00) Eastern Time</Select.Option>
                </Select>
              </FormControl>
              <FormControl>
                <FormControl.Label>Bio</FormControl.Label>
                <Textarea placeholder="Tell us a little bit about yourself" />
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="formcontrol" title="FormControl">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('ReactNode'), 'Required', 'FormControl.Label, the field and, if needed, FormControl.Caption and FormControl.Validation.'],
              [c('required'), c('boolean'), c('false'), 'Marks the field as required: an asterisk in the label and the required attribute on the field.'],
              [c('disabled'), c('boolean'), c('false'), 'Turns off the field.'],
              [c('id'), c('string'), 'Generated', 'The id of the field. Set it only when something else points to it, like an error link.'],
              [c('width'), c('string'), c("'20rem'"), 'The largest width, as a CSS length.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="formcontrol-label" title="FormControl.Label">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('ReactNode'), 'Required', 'The text of the label.'],
              [c('visuallyHidden'), c('boolean'), c('false'), 'Hides the label on the screen. A screen reader still reads it.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="formcontrol-caption" title="FormControl.Caption">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[[c('children'), c('ReactNode'), 'Required', 'Text that gives context about the field.']]}
          />
        </DocsSubsection>
        <DocsSubsection id="formcontrol-validation" title="FormControl.Validation">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('variant'), c("'danger' | 'success'"), 'Required', 'Danger is an error and also marks the field as invalid. Success is a confirmation.'],
              [c('children'), c('string'), 'Required', 'The message.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
