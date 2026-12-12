import { GitBranch } from 'lucide-react'
import { useState } from 'react'
import { Checkbox } from '../../../components/atoms/Checkbox/Checkbox.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { FieldGroup } from '../../../components/molecules/FieldGroup/FieldGroup.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const CHECKBOX = "import { Checkbox } from './components/atoms/Checkbox/Checkbox.tsx'"
const FIELD_GROUP = "import { FieldGroup } from './components/molecules/FieldGroup/FieldGroup.tsx'"
const REACT = "import { useState } from 'react'"

function SelectAllExample() {
  const [items, setItems] = useState([true, false, false])
  const count = items.filter(Boolean).length
  return (
    <FieldGroup legend="Choices">
      <Checkbox
        checked={count === items.length}
        indeterminate={count > 0 && count < items.length}
        onChange={(event) => setItems(items.map(() => event.target.checked))}
      >
        Select all
      </Checkbox>
      {items.map((on, index) => (
        <Checkbox key={index} checked={on} onChange={() => setItems(items.map((value, i) => (i === index ? !value : value)))}>
          {`Choice ${index + 1}`}
        </Checkbox>
      ))}
    </FieldGroup>
  )
}

export function CheckboxOverviewPage() {
  return (
    <ComponentPage
      name="Checkbox"
      slug="checkbox"
      description="A checkbox is a form control for choosing one or more options, each one on or off"
      status="Ready"
      source="src/components/atoms/Checkbox"
      storybookId="atoms-checkbox"
    >
      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li>
            A single Checkbox does not have its own error style or message. Show the validation on the {c('FieldGroup')}, once
            for the whole set.
          </li>
          <li>
            A lone checkbox is rarely required. When a choice is required, mark the group, not one checkbox.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            The text goes in {c('children')}. It is the label, so a click on it also toggles the box. Without a text, pass{' '}
            {c('aria-label')}.
          </p>
          <CodeExample imports={[CHECKBOX]} name="DefaultCheckbox" code={`<Checkbox>Checkbox label</Checkbox>`}>
            <Checkbox>Checkbox label</Checkbox>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="with-caption" title="With a caption">
          <p>
            {c('caption')} adds a line of support under the label. It is linked to the field by {c('aria-describedby')}, so
            a screen reader reads it after the label.
          </p>
          <CodeExample
            imports={[CHECKBOX]}
            name="CheckboxWithCaption"
            code={`<Checkbox caption="This is a caption">Checkbox label</Checkbox>`}
          >
            <Checkbox caption="This is a caption">Checkbox label</Checkbox>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="with-leading-visual" title="With a leading visual">
          <p>
            {c('leadingVisual')} puts an icon between the box and the text. It is decorative, so the label must make sense
            without it.
          </p>
          <CodeExample
            imports={["import { GitBranch } from 'lucide-react'", CHECKBOX]}
            name="CheckboxWithIcon"
            code={`<Checkbox leadingVisual={GitBranch}>Branch</Checkbox>`}
          >
            <Checkbox leadingVisual={GitBranch}>Branch</Checkbox>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="group" title="In a group of checkboxes">
          <p>
            Put related checkboxes in a {c('FieldGroup')}. It adds the legend that names the set, an optional caption and one
            validation message.
          </p>
          <CodeExample
            imports={[CHECKBOX, FIELD_GROUP]}
            name="CheckboxGroup"
            code={`<FieldGroup legend="Choices">
  <Checkbox>Choice one</Checkbox>
  <Checkbox>Choice two</Checkbox>
  <Checkbox>Choice three</Checkbox>
</FieldGroup>`}
          >
            <FieldGroup legend="Choices">
              <Checkbox>Choice one</Checkbox>
              <Checkbox>Choice two</Checkbox>
              <Checkbox>Choice three</Checkbox>
            </FieldGroup>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="validation" title="Group validation">
          <p>The message belongs to the group. Do not repeat it on each checkbox.</p>
          <CodeExample
            imports={[CHECKBOX, FIELD_GROUP]}
            name="CheckboxGroupValidation"
            code={`<FieldGroup legend="Choices" validation={{ variant: 'danger', message: 'Choose at least one option.' }}>
  <Checkbox>Choice one</Checkbox>
  <Checkbox>Choice two</Checkbox>
</FieldGroup>`}
          >
            <FieldGroup legend="Choices" validation={{ variant: 'danger', message: 'Choose at least one option.' }}>
              <Checkbox>Choice one</Checkbox>
              <Checkbox>Choice two</Checkbox>
            </FieldGroup>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="indeterminate" title="Indeterminate">
          <p>
            {c('indeterminate')} shows a dash, for a parent whose children are only partly on. It does not change on its own:
            you decide the next state in {c('onChange')}. It is announced as {c('aria-checked="mixed"')}.
          </p>
          <CodeExample imports={[CHECKBOX]} name="IndeterminateCheckbox" code={`<Checkbox indeterminate>Select all</Checkbox>`}>
            <Checkbox indeterminate readOnly>Select all</Checkbox>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="select-all" title="Select all">
          <p>
            The usual use of the indeterminate state: a parent checkbox that follows the children, and sets all of them when
            clicked.
          </p>
          <CodeExample
            imports={[CHECKBOX, FIELD_GROUP, REACT]}
            name="SelectAll"
            setup={`const [items, setItems] = useState([true, false, false])
const count = items.filter(Boolean).length`}
            code={`<FieldGroup legend="Choices">
  <Checkbox
    checked={count === items.length}
    indeterminate={count > 0 && count < items.length}
    onChange={(event) => setItems(items.map(() => event.target.checked))}
  >
    Select all
  </Checkbox>
  {items.map((on, index) => (
    <Checkbox key={index} checked={on} onChange={() => setItems(items.map((value, i) => (i === index ? !value : value)))}>
      {\`Choice \${index + 1}\`}
    </Checkbox>
  ))}
</FieldGroup>`}
          >
            <SelectAllExample />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="disabled" title="Disabled">
          <p>A disabled checkbox keeps its state, shows it dimmed and leaves the tab order.</p>
          <CodeExample
            imports={[CHECKBOX, FIELD_GROUP]}
            name="DisabledCheckbox"
            code={`<FieldGroup legend="Choices">
  <Checkbox disabled>Unavailable</Checkbox>
  <Checkbox disabled defaultChecked>Unavailable and on</Checkbox>
</FieldGroup>`}
          >
            <FieldGroup legend="Choices">
              <Checkbox disabled>Unavailable</Checkbox>
              <Checkbox disabled defaultChecked>Unavailable and on</Checkbox>
            </FieldGroup>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="checkbox" title="Checkbox">
          <p>Besides these, it takes the attributes of an {c('input')}, like {c('name')}, {c('value')} and {c('required')}.</p>
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('ReactNode'), '–', 'The label. Without it, pass aria-label.'],
              [c('caption'), c('ReactNode'), '–', 'Support text under the label, linked by aria-describedby.'],
              [c('leadingVisual'), c('ComponentType'), '–', 'A decorative icon between the box and the label.'],
              [c('checked'), c('boolean'), '–', 'The state, when you control it. Use it with onChange.'],
              [c('defaultChecked'), c('boolean'), '–', 'The first state, when the box keeps its own.'],
              [c('indeterminate'), c('boolean'), c('false'), 'Shows the mixed state, with a dash. Sets aria-checked to mixed.'],
              [c('disabled'), c('boolean'), c('false'), 'Turns the checkbox off.'],
              [c('validationStatus'), c("'error' | 'success'"), '–', 'Only sets aria-invalid. A single checkbox has no error style.'],
              [c('onChange'), c('(event) => void'), '–', 'Called when the state changes.'],
              [c('ref'), c('Ref<HTMLInputElement>'), '–', 'A ref to the input.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="field-group" title="FieldGroup">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('legend'), c('string'), 'Required', 'Names the group. A screen reader reads it before each option.'],
              [c('caption'), c('string'), '–', 'Support text. It leaves when there is a validation.'],
              [c('validation'), c('{ variant, message }'), '–', 'One message for the whole group. Variant is danger or success.'],
              [c('children'), c('ReactNode'), 'Required', 'The checkboxes, or radios.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
