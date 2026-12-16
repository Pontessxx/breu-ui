import { Checkbox } from '../../../components/atoms/Checkbox/Checkbox.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { CheckboxGroup } from '../../../components/molecules/CheckboxGroup/CheckboxGroup.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function CheckboxGuidelinesPage() {
  return (
    <ComponentPage
      name="Checkbox"
      slug="checkbox"
      description="A checkbox is a form control for choosing one or more options, each one on or off"
      status="Ready"
      source="src/components/atoms/Checkbox"
      storybookId="atoms-checkbox"
    >
      <p>
        Use a checkbox when people can pick none, one or several options from a short list, or turn one setting on or off
        with a Save step after. For exactly one choice from a list, use Radio. For a setting that applies the moment it
        changes, use ToggleSwitch.
      </p>

      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li>
            <b>Box.</b> A square of 1rem. It shows a check when on and a dash when mixed.
          </li>
          <li>
            <b>Label.</b> Always on the right of the box, always visible.
          </li>
          <li>
            <b>Leading icon.</b> Optional, between the box and the text.
          </li>
          <li>
            <b>Caption.</b> Optional, under the label.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="usage" title="Usage">
        <DocsSubsection id="groups" title="Groups">
          <p>
            Related checkboxes go in a {c('CheckboxGroup')}, with a label that says what they choose. Put the group validation
            and the required mark on it, not on each box.
          </p>
        </DocsSubsection>
        <DocsSubsection id="labels" title="Labels">
          <p>
            Write the label as the option itself, like “Email me about new comments”. People should know what “on” means
            without reading anything else. Put the extra detail in the caption.
          </p>
          <DoDont
            do='Name the option, and put the detail in a caption.'
            dont='Do not write the label as a question or a command.'
            doSample={<Checkbox caption="At most one email a day.">Email me about new comments</Checkbox>}
            dontSample={<Checkbox>Do you want emails?</Checkbox>}
          />
        </DocsSubsection>
        <DocsSubsection id="one-or-many" title="One or many">
          <p>
            A group of checkboxes with an empty start is valid: people can choose none. If at least one is needed, say it in
            the legend or caption, and show the error on the group.
          </p>
          <DoDont
            do='Use checkboxes for options that are independent.'
            dont='Do not use a checkbox to choose between two exclusive options. Use Radio.'
            doSample={<CheckboxGroup><CheckboxGroup.Label>Notify me about</CheckboxGroup.Label><Checkbox defaultChecked>Releases</Checkbox><Checkbox>Packages</Checkbox></CheckboxGroup>}
            dontSample={<CheckboxGroup><CheckboxGroup.Label>Plan</CheckboxGroup.Label><Checkbox>Monthly</Checkbox><Checkbox>Yearly</Checkbox></CheckboxGroup>}
          />
        </DocsSubsection>
        <DocsSubsection id="indeterminate" title="Indeterminate">
          <p>
            Use the mixed state only for a parent that summarizes children. It is a state of the parent, not a third choice:
            clicking it sets all children, usually to on.
          </p>
        </DocsSubsection>
        <DocsSubsection id="disabled" title="Disabled">
          <p>
            A disabled checkbox is out of the tab order, so say why it is off in a caption. Hide the option when it never
            applies.
          </p>
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
