import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function RadioGroupAccessibilityPage() {
  return (
    <ComponentPage
      name="RadioGroup"
      slug="radiogroup"
      description="RadioGroup is used to render a short list of mutually exclusive options"
      status="Experimental"
      source="src/components/molecules/RadioGroup"
      storybookId="molecules-radiogroup"
    >
      <p>
        Save the choice only when people send the form, for example with a save button. A group of radios is one tab stop, and
        the arrow keys move and choose at the same time, so a screen reader can only read an option by choosing it. For an
        immediate choice, outside a larger form, use a SegmentedControl.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>
            The group is a {c('fieldset')} with {c('role="radiogroup"')} and a {c('legend')}, so a screen reader reads the name of the
            group before each option. With {c('aria-labelledby')}, it is a {c('div')} with {c('role="radiogroup"')} instead.
          </li>
          <li>Each radio is a native {c('input')} with its own {c('label')}, so the role, the state and the keyboard come from the browser.</li>
          <li>All radios share the {c('name')} of the group, so the browser makes them one tab stop.</li>
          <li>The caption and the validation are linked to the group by {c('aria-describedby')}. The caption of an option is linked to its input.</li>
          <li>{c('disabled')} on the group is the {c('disabled')} attribute of the fieldset. {c('required')} is set on every radio.</li>
          <li>The text has at least 4.5:1 of contrast. The border and the focus ring have at least 3:1. The chosen state is a dot, not only a color.</li>
          <li>The click area and the spacing are at least 24 × 24 CSS px.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <ul>
          <li>{c('Tab')} moves focus into the group, to the chosen radio, or to the first one if none is chosen. A second Tab leaves the group.</li>
          <li>{c('Arrow keys')} move focus to the next or the previous radio and choose it.</li>
          <li>Focus is never trapped, and focusing or choosing does not change the context.</li>
        </ul>
        <p>The Primer pages do not list the keys. This is the native behavior of radios, and it was not tested in a browser here.</p>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Give the group a visible label.</b> Use {c('RadioGroup.Label')}. If a text on the page already names it, point to
            it with {c('aria-labelledby')}.
          </li>
          <li>
            <b>Mark a required choice in the label.</b> Do not start with an option chosen when the person must decide.
          </li>
          <li>
            <b>Give every radio a clear, visible label.</b> Do not rely on a leading icon: it is not announced.
          </li>
          <li>
            <b>Explain the error.</b> The validation says what is wrong and how to fix it.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>The group renders a {c('fieldset')} with a {c('legend')} as its first child, or a {c('div')} with {c('aria-labelledby')}.</li>
          <li>Each radio has a {c('label')} whose {c('for')} matches its {c('id')}.</li>
          <li>The caption and the validation are linked to the group by {c('aria-describedby')}.</li>
          <li>A disabled group has the {c('disabled')} attribute on the fieldset.</li>
          <li>With the keyboard, one Tab enters the group and the arrow keys choose. This was not done in a browser yet.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
