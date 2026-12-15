import { Code } from '../../../components/atoms/Code/Code.tsx'
import { TextInput } from '../../../components/atoms/TextInput/TextInput.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { FormControl } from '../../../components/molecules/FormControl/FormControl.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function TextInputGuidelinesPage() {
  return (
    <ComponentPage
      name="TextInput"
      slug="textinput"
      description="TextInput is used to set a value that is a single line of text"
      status="Ready"
      source="src/components/atoms/TextInput"
      storybookId="atoms-textinput"
    >
      <p>
        Use a TextInput for a value of one line, like a name or an email. For several lines, use a Textarea. For a value from
        a fixed list, use a Select. To suggest values while typing, use an Autocomplete.
      </p>

      <DocsSection id="anatomy" title="Anatomy">
        <p>The FormControl draws the label, the required indicator, the caption and the message. The TextInput is the input.</p>
        <ul>
          <li>
            <b>Label.</b> Required, from the FormControl. It can be visually hidden, but it must exist.
          </li>
          <li>
            <b>Required indicator.</b> An asterisk, on every required field, even if all of them are required.
          </li>
          <li>
            <b>Input.</b> The TextInput. It may have a leading visual, a trailing visual or a trailing action.
          </li>
          <li>
            <b>Caption.</b> Optional. Context or instructions. Leave it out when it repeats the label.
          </li>
          <li>
            <b>Validation message.</b> Optional. One message that says why the value is invalid and how to fix it.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="best-practices" title="Best practices">
        <DocsSubsection id="placeholder" title="Placeholder">
          <p>
            Use the placeholder only as an example of the value, like “name@example.com”. It disappears when typing and its
            color is light, so never put the label or an important rule in it.
          </p>
          <DoDont
            do="A label, and a placeholder that shows an example."
            dont="A placeholder that works as the label."
            doSample={
              <FormControl>
                <FormControl.Label>Email</FormControl.Label>
                <TextInput placeholder="name@example.com" />
              </FormControl>
            }
            dontSample={<TextInput aria-label="Email" placeholder="Email" />}
          />
        </DocsSubsection>
        <DocsSubsection id="width" title="Width">
          <p>
            Match the width to the value: a short one for a postal code, a long one for an address. Set it with the {c('width')}{' '}
            of the FormControl.
          </p>
        </DocsSubsection>
        <DocsSubsection id="other-fields" title="When it is not a TextInput">
          <p>
            If the field takes free text or a choice from a list, think about an Autocomplete: people can pick one value or
            type their own.
          </p>
        </DocsSubsection>
        <DocsSubsection id="visuals" title="Icons, text and actions">
          <p>
            One visual is enough: a leading icon, or a trailing one. A trailing action, like a clear button, should be alone
            at the end. Do not use an icon as the only label.
          </p>
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
