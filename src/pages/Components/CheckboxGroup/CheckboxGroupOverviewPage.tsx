import { Checkbox } from '../../../components/atoms/Checkbox/Checkbox.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CheckboxGroup } from '../../../components/molecules/CheckboxGroup/CheckboxGroup.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const CHECKBOX = "import { Checkbox } from './components/atoms/Checkbox/Checkbox.tsx'"
const GROUP = "import { CheckboxGroup } from './components/molecules/CheckboxGroup/CheckboxGroup.tsx'"

export function CheckboxGroupOverviewPage() {
  return (
    <ComponentPage
      name="CheckboxGroup"
      slug="checkboxgroup"
      description="CheckboxGroup renders a set of Checkboxes"
      status="Experimental"
      source="src/components/molecules/CheckboxGroup"
      storybookId="molecules-checkboxgroup"
    >
      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            The group has a {c('CheckboxGroup.Label')} and the {c('Checkbox')} options. Each checkbox keeps its own label, so
            there is no wrapper around it.
          </p>
          <CodeExample
            imports={[CHECKBOX, GROUP]}
            name="DefaultCheckboxGroup"
            code={`<CheckboxGroup>
  <CheckboxGroup.Label>Choices</CheckboxGroup.Label>
  <Checkbox value="one">Choice one</Checkbox>
  <Checkbox value="two">Choice two</Checkbox>
  <Checkbox value="three">Choice three</Checkbox>
</CheckboxGroup>`}
          >
            <CheckboxGroup>
              <CheckboxGroup.Label>Choices</CheckboxGroup.Label>
              <Checkbox value="one">Choice one</Checkbox>
              <Checkbox value="two">Choice two</Checkbox>
              <Checkbox value="three">Choice three</Checkbox>
            </CheckboxGroup>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="caption" title="With a caption">
          <CodeExample
            imports={[CHECKBOX, GROUP]}
            name="CheckboxGroupWithCaption"
            code={`<CheckboxGroup>
  <CheckboxGroup.Label>Choices</CheckboxGroup.Label>
  <CheckboxGroup.Caption>Caption about the choices</CheckboxGroup.Caption>
  <Checkbox value="one">Choice one</Checkbox>
  <Checkbox value="two">Choice two</Checkbox>
  <Checkbox value="three">Choice three</Checkbox>
</CheckboxGroup>`}
          >
            <CheckboxGroup>
              <CheckboxGroup.Label>Choices</CheckboxGroup.Label>
              <CheckboxGroup.Caption>Caption about the choices</CheckboxGroup.Caption>
              <Checkbox value="one">Choice one</Checkbox>
              <Checkbox value="two">Choice two</Checkbox>
              <Checkbox value="three">Choice three</Checkbox>
            </CheckboxGroup>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="validation" title="With a validation message">
          <p>
            One message for the whole group, not one per checkbox. {c('variant')} is {c('danger')} for an error or{' '}
            {c('success')}. It goes under the options, whatever the order it is written in.
          </p>
          <CodeExample
            imports={[CHECKBOX, GROUP]}
            name="CheckboxGroupWithValidation"
            code={`<CheckboxGroup>
  <CheckboxGroup.Label>Choices</CheckboxGroup.Label>
  <Checkbox value="one">Choice one</Checkbox>
  <Checkbox value="two">Choice two</Checkbox>
  <CheckboxGroup.Validation variant="danger">Something went wrong</CheckboxGroup.Validation>
</CheckboxGroup>`}
          >
            <CheckboxGroup>
              <CheckboxGroup.Label>Choices</CheckboxGroup.Label>
              <Checkbox value="one">Choice one</Checkbox>
              <Checkbox value="two">Choice two</Checkbox>
              <CheckboxGroup.Validation variant="danger">Something went wrong</CheckboxGroup.Validation>
            </CheckboxGroup>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="required" title="Selection required">
          <p>
            {c('required')} marks the label with an asterisk, and screen readers hear “required” after it. A native checkbox
            cannot be required as a group, so check the selection yourself when the form is sent, and show a validation message.
          </p>
          <CodeExample
            imports={[CHECKBOX, GROUP]}
            name="RequiredCheckboxGroup"
            code={`<CheckboxGroup required>
  <CheckboxGroup.Label>Choices</CheckboxGroup.Label>
  <Checkbox value="one">Choice one</Checkbox>
  <Checkbox value="two">Choice two</Checkbox>
</CheckboxGroup>`}
          >
            <CheckboxGroup required>
              <CheckboxGroup.Label>Choices</CheckboxGroup.Label>
              <Checkbox value="one">Choice one</Checkbox>
              <Checkbox value="two">Choice two</Checkbox>
            </CheckboxGroup>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="disabled" title="Disabled">
          <p>{c('disabled')} on the group turns off every option at once.</p>
          <CodeExample
            imports={[CHECKBOX, GROUP]}
            name="DisabledCheckboxGroup"
            code={`<CheckboxGroup disabled>
  <CheckboxGroup.Label>Choices</CheckboxGroup.Label>
  <Checkbox value="one" defaultChecked>Choice one</Checkbox>
  <Checkbox value="two">Choice two</Checkbox>
</CheckboxGroup>`}
          >
            <CheckboxGroup disabled>
              <CheckboxGroup.Label>Choices</CheckboxGroup.Label>
              <Checkbox value="one" defaultChecked>Choice one</Checkbox>
              <Checkbox value="two">Choice two</Checkbox>
            </CheckboxGroup>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="checkboxgroup-props" title="CheckboxGroup">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('ReactNode'), 'Required', 'The Label, the Caption, the Validation and the Checkboxes.'],
              [c('required'), c('boolean'), c('false'), 'Marks the selection as required, on the label.'],
              [c('disabled'), c('boolean'), c('false'), 'Turns off every option.'],
              [c('onChange'), c('(selected: string[], event) => void'), '–', 'Called on every change, with the value of each checked checkbox.'],
              [c('aria-labelledby'), c('string'), '–', 'Names the group with text that is already on the page, instead of a Label.'],
              [c('id'), c('string'), 'Generated', 'Links the label, the caption and the validation. Set it to select the group in a test.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="parts-props" title="CheckboxGroup.Caption and CheckboxGroup.Validation">
          <DocsTable
            columns={['Part', 'Name', 'Type', 'Description']}
            rows={[
              [c('Label'), c('children'), c('ReactNode'), 'The title of the group.'],
              [c('Caption'), c('children'), c('ReactNode'), 'Support text about the choices.'],
              [c('Validation'), c('children'), c('string'), 'The message for the whole group.'],
              [c('Validation'), c('variant'), c("'danger' | 'success'"), 'Changes the style to match the status.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
