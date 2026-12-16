import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Radio } from '../../../components/atoms/Radio/Radio.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { RadioGroup } from '../../../components/molecules/RadioGroup/RadioGroup.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const RADIO = "import { Radio } from './components/atoms/Radio/Radio.tsx'"
const GROUP = "import { RadioGroup } from './components/molecules/RadioGroup/RadioGroup.tsx'"

export function RadioGroupOverviewPage() {
  return (
    <ComponentPage
      name="RadioGroup"
      slug="radiogroup"
      description="RadioGroup is used to render a short list of mutually exclusive options"
      status="Experimental"
      source="src/components/molecules/RadioGroup"
      storybookId="molecules-radiogroup"
    >
      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            The {c('name')} goes on the group, and every {c('Radio')} gets it, so the browser lets only one be on. Start with
            one chosen when there is a sensible default.
          </p>
          <CodeExample
            imports={[RADIO, GROUP]}
            name="DefaultRadioGroup"
            code={`<RadioGroup name="defaultRadioGroup">
  <RadioGroup.Label>Choices</RadioGroup.Label>
  <Radio value="one">Choice one</Radio>
  <Radio value="two" defaultChecked>Choice two</Radio>
  <Radio value="three">Choice three</Radio>
</RadioGroup>`}
          >
            <RadioGroup name="defaultRadioGroup">
              <RadioGroup.Label>Choices</RadioGroup.Label>
              <Radio value="one">Choice one</Radio>
              <Radio value="two" defaultChecked>Choice two</Radio>
              <Radio value="three">Choice three</Radio>
            </RadioGroup>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="caption" title="With a caption">
          <CodeExample
            imports={[RADIO, GROUP]}
            name="RadioGroupWithCaption"
            code={`<RadioGroup name="captionRadioGroup">
  <RadioGroup.Label>Choices</RadioGroup.Label>
  <RadioGroup.Caption>This is a caption</RadioGroup.Caption>
  <Radio value="one">Choice one</Radio>
  <Radio value="two" defaultChecked>Choice two</Radio>
  <Radio value="three">Choice three</Radio>
</RadioGroup>`}
          >
            <RadioGroup name="captionRadioGroup">
              <RadioGroup.Label>Choices</RadioGroup.Label>
              <RadioGroup.Caption>This is a caption</RadioGroup.Caption>
              <Radio value="one">Choice one</Radio>
              <Radio value="two" defaultChecked>Choice two</Radio>
              <Radio value="three">Choice three</Radio>
            </RadioGroup>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="validation" title="With a validation message">
          <p>One message for the whole group. {c('variant')} is {c('danger')} for an error or {c('success')}.</p>
          <CodeExample
            imports={[RADIO, GROUP]}
            name="RadioGroupWithValidation"
            code={`<RadioGroup name="validationRadioGroup">
  <RadioGroup.Label>Choices</RadioGroup.Label>
  <Radio value="one">Choice one</Radio>
  <Radio value="two">Choice two</Radio>
  <RadioGroup.Validation variant="danger">Something went wrong</RadioGroup.Validation>
</RadioGroup>`}
          >
            <RadioGroup name="validationRadioGroup">
              <RadioGroup.Label>Choices</RadioGroup.Label>
              <Radio value="one">Choice one</Radio>
              <Radio value="two">Choice two</Radio>
              <RadioGroup.Validation variant="danger">Something went wrong</RadioGroup.Validation>
            </RadioGroup>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="required" title="Selection required">
          <p>
            {c('required')} marks the label with an asterisk and sets the attribute on every radio, so the browser also blocks
            the form until one is chosen. Do not start with one chosen if the person must decide.
          </p>
          <CodeExample
            imports={[RADIO, GROUP]}
            name="RequiredRadioGroup"
            code={`<RadioGroup required name="requiredRadioGroup">
  <RadioGroup.Label>Choices</RadioGroup.Label>
  <Radio value="one">Choice one</Radio>
  <Radio value="two">Choice two</Radio>
</RadioGroup>`}
          >
            <RadioGroup required name="requiredRadioGroup">
              <RadioGroup.Label>Choices</RadioGroup.Label>
              <Radio value="one">Choice one</Radio>
              <Radio value="two">Choice two</Radio>
            </RadioGroup>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="disabled" title="Disabled">
          <CodeExample
            imports={[RADIO, GROUP]}
            name="DisabledRadioGroup"
            code={`<RadioGroup disabled name="disabledRadioGroup">
  <RadioGroup.Label>Choices</RadioGroup.Label>
  <Radio value="one" defaultChecked>Choice one</Radio>
  <Radio value="two">Choice two</Radio>
</RadioGroup>`}
          >
            <RadioGroup disabled name="disabledRadioGroup">
              <RadioGroup.Label>Choices</RadioGroup.Label>
              <Radio value="one" defaultChecked>Choice one</Radio>
              <Radio value="two">Choice two</Radio>
            </RadioGroup>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="radiogroup-props" title="RadioGroup">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('name'), c('string'), 'Required', 'The name of the group. Every Radio inside gets it.'],
              [c('children'), c('ReactNode'), 'Required', 'The Label, the Caption, the Validation and the Radios.'],
              [c('required'), c('boolean'), c('false'), 'Marks the choice as required, on the label and on every radio.'],
              [c('disabled'), c('boolean'), c('false'), 'Turns off every option.'],
              [c('onChange'), c('(selected: string, event) => void'), '–', 'Called when the choice changes, with the value of the radio that was chosen.'],
              [c('aria-labelledby'), c('string'), '–', 'Names the group with text that is already on the page, instead of a Label.'],
              [c('id'), c('string'), 'Generated', 'Links the label, the caption and the validation.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="parts-props" title="RadioGroup.Label, Caption and Validation">
          <DocsTable
            columns={['Part', 'Name', 'Type', 'Description']}
            rows={[
              [c('Label'), c('children'), c('ReactNode'), 'The title of the group.'],
              [c('Caption'), c('children'), c('ReactNode'), 'Support text about the choice.'],
              [c('Validation'), c('children'), c('string'), 'The message for the whole group.'],
              [c('Validation'), c('variant'), c("'danger' | 'success'"), 'Changes the style to match the status.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
