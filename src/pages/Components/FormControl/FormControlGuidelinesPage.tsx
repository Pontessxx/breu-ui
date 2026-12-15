import { Code } from '../../../components/atoms/Code/Code.tsx'
import { TextInput } from '../../../components/atoms/TextInput/TextInput.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { FormControl } from '../../../components/molecules/FormControl/FormControl.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function FormControlGuidelinesPage() {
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
        Every field in a form goes inside a FormControl. For the rules of a whole form (order, columns, sizes, when to
        validate), see the Forms pattern.
      </p>

      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li>
            <b>Label.</b> Required. It stays above the field and always visible.
          </li>
          <li>
            <b>Required indicator.</b> An asterisk after the label, when the field is required.
          </li>
          <li>
            <b>Field.</b> The control that sets the value.
          </li>
          <li>
            <b>Caption.</b> Optional. Context about the field, under it.
          </li>
          <li>
            <b>Validation message.</b> Optional. The result of the check, under the field.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="usage" title="Usage">
        <DocsSubsection id="label" title="Label">
          <p>
            Name what the person types, in a few words. Use the visually hidden label only when another visible text already
            names the field.
          </p>
        </DocsSubsection>
        <DocsSubsection id="caption" title="Caption">
          <p>
            A caption adds something the label cannot: the format, who sees the value, how it will be used. If it only
            repeats the label, remove it.
          </p>
          <DoDont
            do="A caption that adds new information."
            dont="A caption that repeats the label."
            doSample={
              <FormControl>
                <FormControl.Label>Name</FormControl.Label>
                <TextInput />
                <FormControl.Caption>This will be publicly visible</FormControl.Caption>
              </FormControl>
            }
            dontSample={
              <FormControl>
                <FormControl.Label>Name</FormControl.Label>
                <TextInput />
                <FormControl.Caption>Enter your name</FormControl.Caption>
              </FormControl>
            }
          />
        </DocsSubsection>
        <DocsSubsection id="validation" title="Validation">
          <p>
            Say what is wrong and how to fix it: “Enter an email like name@example.com”, not “Invalid”. Use {c('success')} only
            when the person gains from knowing, like a name that is free.
          </p>
        </DocsSubsection>
        <DocsSubsection id="required" title="Required">
          <p>
            Mark the fields that are required, not the ones that are optional, and do it in the FormControl so the asterisk
            and the attribute go together.
          </p>
        </DocsSubsection>
        <DocsSubsection id="checkbox-and-radio" title="Checkbox and radio">
          <p>
            A Checkbox and a Radio carry their own label and caption, because the label goes beside the box. Do not wrap them
            in a FormControl. For a set of them, use the group described in the Checkbox page.
          </p>
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
