import { Checkbox } from '../../../components/atoms/Checkbox/Checkbox.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CheckboxGroup } from '../../../components/molecules/CheckboxGroup/CheckboxGroup.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function CheckboxGroupGuidelinesPage() {
  return (
    <ComponentPage
      name="CheckboxGroup"
      slug="checkboxgroup"
      description="CheckboxGroup renders a set of Checkboxes"
      status="Experimental"
      source="src/components/molecules/CheckboxGroup"
      storybookId="molecules-checkboxgroup"
    >
      <p>
        Use a CheckboxGroup to let people choose several items from a list, or to mark one item as chosen when it comes with
        others that are related.
      </p>

      <DocsSection id="anatomy" title="Anatomy">
        <DocsTable
          columns={['Part', 'Required', 'Description']}
          rows={[
            ['Label', 'Yes', 'The title. It names the group and says how the options relate.'],
            ['Required indicator', 'If required', 'An asterisk in the label. Screen readers also hear “required”.'],
            ['Caption', 'No', 'Extra context, when the label alone is not enough.'],
            ['Options', 'Yes', 'A list of Checkboxes.'],
            ['Validation message', 'No', 'Says why the selection failed. One message for the group.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li>Put the checkboxes in a logical order.</li>
          <li>If only one option can be chosen, use a {c('RadioGroup')}.</li>
          <li>
            Each checkbox is independent. Checking one must not check or disable another. A “select all” is the exception, and
            uses the indeterminate state.
          </li>
          <li>Do not save on each click. Let people review, and save when they send the form.</li>
        </ul>
        <DoDont
          do="Use checkboxes for options that are independent."
          dont="Do not use checkboxes to choose between exclusive options. Use a RadioGroup."
          doSample={
            <CheckboxGroup>
              <CheckboxGroup.Label>Notify me about</CheckboxGroup.Label>
              <Checkbox defaultChecked>Releases</Checkbox>
              <Checkbox>Packages</Checkbox>
            </CheckboxGroup>
          }
          dontSample={
            <CheckboxGroup>
              <CheckboxGroup.Label>Plan</CheckboxGroup.Label>
              <Checkbox>Monthly</Checkbox>
              <Checkbox>Yearly</Checkbox>
            </CheckboxGroup>
          }
        />
        <DoDont
          do="Name what the group chooses, with a label like “Notify me about”."
          dont="Do not leave related checkboxes without a group. Screen readers lose the context of each option."
          doSample={
            <CheckboxGroup>
              <CheckboxGroup.Label>Notify me about</CheckboxGroup.Label>
              <Checkbox defaultChecked>Releases</Checkbox>
              <Checkbox>Packages</Checkbox>
            </CheckboxGroup>
          }
          dontSample={
            <div style={{ display: 'grid', gap: '0.5rem' }}>
              <Checkbox defaultChecked>Releases</Checkbox>
              <Checkbox>Packages</Checkbox>
            </div>
          }
        />
      </DocsSection>
    </ComponentPage>
  )
}
