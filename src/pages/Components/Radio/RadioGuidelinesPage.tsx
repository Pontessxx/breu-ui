import { Checkbox } from '../../../components/atoms/Checkbox/Checkbox.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Radio } from '../../../components/atoms/Radio/Radio.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { CheckboxGroup } from '../../../components/molecules/CheckboxGroup/CheckboxGroup.tsx'
import { RadioGroup } from '../../../components/molecules/RadioGroup/RadioGroup.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function RadioGuidelinesPage() {
  return (
    <ComponentPage
      name="Radio"
      slug="radio"
      description="A radio button is a form control for choosing one option from a short list"
      status="Ready"
      source="src/components/atoms/Radio"
      storybookId="atoms-radio"
    >
      <p>
        Use a radio to choose exactly one option from a short list, when all the options should be visible at once. For a
        long list, use a Select. For several choices at the same time, use a Checkbox. For a choice that applies as soon as
        it is made, like a view, use a Segmented control.
      </p>

      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li>
            <b>Circle.</b> A circle of 1rem. It shows a dot when it is chosen.
          </li>
          <li>
            <b>Label.</b> Always on the right of the circle, always visible.
          </li>
          <li>
            <b>Leading icon.</b> Optional, between the circle and the text.
          </li>
          <li>
            <b>Caption.</b> Optional, under the label.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="usage" title="Usage">
        <DocsSubsection id="groups" title="Groups">
          <p>
            A radio never stands alone, because it cannot be turned off. Put at least two in a {c('RadioGroup')}, with a
            label that says what they choose. Put the validation on the group, not on each radio.
          </p>
        </DocsSubsection>
        <DocsSubsection id="default-choice" title="Default choice">
          <p>
            Start with one option chosen when there is a safe default. If there is none, start empty and show an error on the
            group when the person sends the form without choosing. Do not choose for the person when the answer matters.
          </p>
        </DocsSubsection>
        <DocsSubsection id="exclusive" title="Exclusive options">
          <p>Use radios when only one option can be true. Use checkboxes when options are independent.</p>
          <DoDont
            do="Radios for options that exclude each other."
            dont="Checkboxes for options that exclude each other."
            doSample={
              <RadioGroup name="guidelines-do">
                <RadioGroup.Label>Plan</RadioGroup.Label>
                <Radio defaultChecked>Monthly</Radio>
                <Radio>Yearly</Radio>
              </RadioGroup>
            }
            dontSample={
              <CheckboxGroup>
                <CheckboxGroup.Label>Plan</CheckboxGroup.Label>
                <Checkbox>Monthly</Checkbox>
                <Checkbox>Yearly</Checkbox>
              </CheckboxGroup>
            }
          />
        </DocsSubsection>
        <DocsSubsection id="labels" title="Labels">
          <p>
            Write each label as the option itself, short and different from the others. Put the extra detail in the caption.
          </p>
        </DocsSubsection>
        <DocsSubsection id="disabled" title="Disabled">
          <p>
            A disabled radio is out of the tab order, so say why it is off in a caption. Hide the option when it never
            applies.
          </p>
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
