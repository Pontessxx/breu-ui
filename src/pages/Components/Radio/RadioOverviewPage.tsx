import { Palette } from 'lucide-react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Radio } from '../../../components/atoms/Radio/Radio.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { FieldGroup } from '../../../components/molecules/FieldGroup/FieldGroup.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const RADIO = "import { Radio } from './components/atoms/Radio/Radio.tsx'"
const FIELD_GROUP = "import { FieldGroup } from './components/molecules/FieldGroup/FieldGroup.tsx'"

export function RadioOverviewPage() {
  return (
    <ComponentPage
      name="Radio"
      slug="radio"
      description="A radio button is a form control for choosing one option from a short list"
      status="Ready"
      source="src/components/atoms/Radio"
      storybookId="atoms-radio"
    >
      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li>
            Do not use a Radio alone. Render it in a group of related radios, in a {c('FieldGroup')}, all with the same{' '}
            {c('name')}.
          </li>
          <li>A radio cannot be unchecked, so use it only when a choice is required. For an optional choice, use a Checkbox.</li>
          <li>
            A single Radio does not have its own error style or message. Show the validation on the group, once for the
            whole set.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            The text goes in {c('children')}. It is the label, so a click on it also chooses the option. Without a text, pass{' '}
            {c('aria-label')}. In use, a Radio always comes with others, as in the group below.
          </p>
          <CodeExample imports={[RADIO]} name="DefaultRadio" code={`<Radio name="example" value="one">Radio label</Radio>`}>
            <Radio name="example-default" value="one">Radio label</Radio>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="with-caption" title="With a caption">
          <p>
            {c('caption')} adds a line of support under the label. It is linked to the field by {c('aria-describedby')}, so
            a screen reader reads it after the label.
          </p>
          <CodeExample
            imports={[RADIO]}
            name="RadioWithCaption"
            code={`<Radio name="example" value="one" caption="This is a caption">Radio label</Radio>`}
          >
            <Radio name="example-caption" value="one" caption="This is a caption">Radio label</Radio>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="with-leading-visual" title="With a leading visual">
          <p>
            {c('leadingVisual')} puts an icon between the circle and the text. It is decorative, so the label must make sense
            without it.
          </p>
          <CodeExample
            imports={["import { Palette } from 'lucide-react'", RADIO]}
            name="RadioWithIcon"
            code={`<Radio name="example" value="design" leadingVisual={Palette}>Design</Radio>`}
          >
            <Radio name="example-visual" value="design" leadingVisual={Palette}>Design</Radio>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="group" title="In a group of radio buttons">
          <p>
            Put the radios in a {c('FieldGroup')}. It adds the legend that names the set. Give every radio the same{' '}
            {c('name')}, so the browser makes them one group and lets only one be on. Start with one chosen, with{' '}
            {c('defaultChecked')}, when there is a sensible default.
          </p>
          <CodeExample
            imports={[RADIO, FIELD_GROUP]}
            name="RadioGroup"
            code={`<FieldGroup legend="Choices">
  <Radio name="choices" value="one">Choice one</Radio>
  <Radio name="choices" value="two" defaultChecked>Choice two</Radio>
  <Radio name="choices" value="three">Choice three</Radio>
</FieldGroup>`}
          >
            <FieldGroup legend="Choices">
              <Radio name="example-group" value="one">Choice one</Radio>
              <Radio name="example-group" value="two" defaultChecked>Choice two</Radio>
              <Radio name="example-group" value="three">Choice three</Radio>
            </FieldGroup>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="validation" title="Group validation">
          <p>The message belongs to the group. Do not repeat it on each radio.</p>
          <CodeExample
            imports={[RADIO, FIELD_GROUP]}
            name="RadioGroupValidation"
            code={`<FieldGroup legend="Choices" validation={{ variant: 'danger', message: 'Choose one option.' }}>
  <Radio name="choices" value="one">Choice one</Radio>
  <Radio name="choices" value="two">Choice two</Radio>
</FieldGroup>`}
          >
            <FieldGroup legend="Choices" validation={{ variant: 'danger', message: 'Choose one option.' }}>
              <Radio name="example-validation" value="one">Choice one</Radio>
              <Radio name="example-validation" value="two">Choice two</Radio>
            </FieldGroup>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="disabled" title="Disabled">
          <p>A disabled radio keeps its state, shows it dimmed and leaves the tab order.</p>
          <CodeExample
            imports={[RADIO, FIELD_GROUP]}
            name="DisabledRadio"
            code={`<FieldGroup legend="Choices">
  <Radio name="choices" value="one" disabled>Unavailable</Radio>
  <Radio name="choices" value="two" defaultChecked disabled>Unavailable and on</Radio>
</FieldGroup>`}
          >
            <FieldGroup legend="Choices">
              <Radio name="example-disabled" value="one" disabled>Unavailable</Radio>
              <Radio name="example-disabled" value="two" defaultChecked disabled>Unavailable and on</Radio>
            </FieldGroup>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="radio" title="Radio">
          <p>Besides these, it takes the attributes of an {c('input')}, like {c('required')}.</p>
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('name'), c('string'), '–', 'Groups the radios. Use the same one in every radio of the set.'],
              [c('value'), c('string'), '–', 'A unique value, never shown. It is what a form sends.'],
              [c('children'), c('ReactNode'), '–', 'The label. Without it, pass aria-label.'],
              [c('caption'), c('ReactNode'), '–', 'Support text under the label, linked by aria-describedby.'],
              [c('leadingVisual'), c('ComponentType'), '–', 'A decorative icon between the circle and the label.'],
              [c('checked'), c('boolean'), '–', 'The state, when you control it. Use it with onChange.'],
              [c('defaultChecked'), c('boolean'), '–', 'The first state, when the radio keeps its own.'],
              [c('disabled'), c('boolean'), c('false'), 'Turns the radio off.'],
              [c('onChange'), c('(event) => void'), '–', 'Called when the radio is chosen.'],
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
              [c('children'), c('ReactNode'), 'Required', 'The radios, or checkboxes.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
