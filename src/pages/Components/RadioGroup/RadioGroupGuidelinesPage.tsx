import { Checkbox } from '../../../components/atoms/Checkbox/Checkbox.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Radio } from '../../../components/atoms/Radio/Radio.tsx'
import { CheckboxGroup } from '../../../components/molecules/CheckboxGroup/CheckboxGroup.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { RadioGroup } from '../../../components/molecules/RadioGroup/RadioGroup.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function RadioGroupGuidelinesPage() {
  return (
    <ComponentPage
      name="RadioGroup"
      slug="radiogroup"
      description="RadioGroup is used to render a short list of mutually exclusive options"
      status="Experimental"
      source="src/components/molecules/RadioGroup"
      storybookId="molecules-radiogroup"
    >
      <p>Use a RadioGroup to let people choose a single option from a short list of related options.</p>

      <DocsSection id="anatomy" title="Anatomy">
        <DocsTable
          columns={['Part', 'Required', 'Description']}
          rows={[
            ['Label', 'Yes', 'The title that names the group.'],
            ['Required indicator', 'If required', 'An asterisk in the label. Screen readers also hear “required”.'],
            ['Caption', 'No', 'Extra context, when the label alone is not enough.'],
            ['Options', 'Yes', 'A list of Radios that exclude each other.'],
            ['Validation message', 'No', 'Says why the choice failed. One message for the group.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="usage" title="Usage">
        <DocsSubsection id="orientation" title="Orientation">
          <p>The options are always stacked. A vertical list is easier to scan. There is no horizontal option.</p>
        </DocsSubsection>
        <DocsSubsection id="best-practices" title="Best practices">
          <ul>
            <li>Put the radios in a logical order.</li>
            <li>
              Keep the list short, with six options or fewer. For more, use a {c('Select')}, an {c('ActionMenu')} or an{' '}
              {c('Autocomplete')}.
            </li>
            <li>
              A radio cannot be unchecked, so use a RadioGroup only when a choice is required. For a choice that can be empty,
              add an option like “None of these”, or use a CheckboxGroup that fails when more than one is chosen.
            </li>
            <li>If one option is the most likely, start with it chosen.</li>
            <li>Do not save on each click. Let people review, and save when they send the form. For an immediate choice, use a SegmentedControl.</li>
          </ul>
          <DoDont
            do="Use radios for options that exclude each other."
            dont="Do not use radios for options that can be combined. Use a CheckboxGroup."
            doSample={
              <RadioGroup name="usage-do">
                <RadioGroup.Label>Plan</RadioGroup.Label>
                <Radio defaultChecked>Monthly</Radio>
                <Radio>Yearly</Radio>
              </RadioGroup>
            }
            dontSample={
              <CheckboxGroup>
                <CheckboxGroup.Label>Notify me about</CheckboxGroup.Label>
                <Checkbox>Releases</Checkbox>
                <Checkbox>Packages</Checkbox>
              </CheckboxGroup>
            }
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
