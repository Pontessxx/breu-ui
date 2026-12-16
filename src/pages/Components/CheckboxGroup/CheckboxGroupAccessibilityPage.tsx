import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function CheckboxGroupAccessibilityPage() {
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
        Checkboxes are most often used in a group. After someone checks an option, do not apply the result until they send the
        form with a save button. For an immediate on and off, outside a larger form, use a ToggleSwitch.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>
            The group is a {c('fieldset')} with a {c('legend')}, so a screen reader reads the name of the group before each
            option. With {c('aria-labelledby')}, it is a {c('div')} with {c('role="group"')} instead.
          </li>
          <li>Each checkbox is a native {c('input')} with its own {c('label')}, so the role, the state and the keyboard come from the browser.</li>
          <li>The caption and the validation are linked to the group by {c('aria-describedby')}. The caption of an option is linked to its input.</li>
          <li>{c('disabled')} on the group is the {c('disabled')} attribute of the fieldset, which turns off every input inside.</li>
          <li>An indeterminate checkbox has {c('aria-checked="mixed"')}.</li>
          <li>The text has at least 4.5:1 of contrast. The border and the focus ring have at least 3:1. The checked state is a mark, not only a color.</li>
          <li>The click area and the spacing are at least 24 × 24 CSS px.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <ul>
          <li>{c('Tab')} moves focus to each checkbox, one by one, unless it is disabled.</li>
          <li>{c('Space')} checks or unchecks the focused checkbox.</li>
          <li>Focus is never trapped, and focusing or checking does not change the context.</li>
        </ul>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Give the group a visible label.</b> Use {c('CheckboxGroup.Label')}. If a text on the page already names it, point
            to it with {c('aria-labelledby')}.
          </li>
          <li>
            <b>Mark a required selection in the label.</b> The asterisk is in the label, and screen readers hear “required”. Say
            it in words too, when the form allows.
          </li>
          <li>
            <b>Give every checkbox a clear, visible label.</b> Do not rely on a leading icon: it is not announced.
          </li>
          <li>
            <b>Explain the error.</b> The validation says what is wrong and how to fix it.
          </li>
        </ul>
        <p>
          Known issue from the Primer page: in NVDA, the description of a group is not read when a checkbox gets focus. So do not
          put information that is vital only in the caption.
        </p>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>The group renders a {c('fieldset')} with a {c('legend')} as its first child, or a {c('div')} with {c('role="group"')} and {c('aria-labelledby')}.</li>
          <li>Each checkbox has a {c('label')} whose {c('for')} matches its {c('id')}.</li>
          <li>The caption and the validation are linked to the group by {c('aria-describedby')}.</li>
          <li>A disabled group has the {c('disabled')} attribute on the fieldset.</li>
          <li>Reading the group with a screen reader says its name, then each option and its state. This was not done in a browser yet.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
