import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function ToggleSwitchAccessibilityPage() {
  return (
    <ComponentPage
      name="ToggleSwitch"
      slug="toggleswitch"
      description="ToggleSwitch is used to immediately toggle a setting on or off"
      status="Ready"
      source="src/components/atoms/ToggleSwitch"
      storybookId="atoms-toggleswitch"
    >
      <p>
        The Primer ToggleSwitch is a button with {c('aria-pressed')}. Ours is a native {c('input type="checkbox"')} with{' '}
        {c('role="switch"')}: a screen reader says “switch, on” or “switch, off”, and the keyboard comes from the browser. Both
        are valid ways to expose a toggle, and ours keeps the form behavior of a checkbox.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>
            It renders an {c('input')} and a {c('label')} linked by {c('for')}, so the label is the accessible name and a click
            on it toggles the switch.
          </li>
          <li>The role is {c('switch')}, and the on or off state is the native checked state.</li>
          <li>The caption is linked to the input by {c('aria-describedby')}.</li>
          <li>The disabled state is the {c('disabled')} attribute.</li>
          <li>The track and the knob are hidden from assistive technology. The status text, “On” and “Off”, is hidden too, because the role already says the state.</li>
          <li>The focus ring shows only for the keyboard, with at least 3:1 of contrast.</li>
          <li>The label, the caption and the status have at least 4.5:1 of contrast. The track, when it is on, has at least 3:1 against the background.</li>
          <li>The row is 1.5rem high, and the label is part of the target, so the whole row responds to a click or a tap.</li>
          <li>The knob stops animating with the system setting for reduced motion.</li>
        </ul>
        <p>
          The track of an off switch is the one accepted exception to the contrast rule. That is why the label is required, and{' '}
          {c('statusLabel')} is available when the state must not depend on color.
        </p>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Action']}
          rows={[
            [c('Tab'), 'Moves focus to the switch, and on to the next element. A disabled switch is skipped.'],
            [c('Space'), 'Turns the switch on or off.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Give a visible label.</b> It is a required child. Write the setting or the action, not the state, and keep the
            visible text in the accessible name.
          </li>
          <li>
            <b>Put the detail in a caption.</b> The caption is linked and stays on the screen.
          </li>
          <li>
            <b>Do not change the context.</b> Toggling must not move the focus or open something unexpected.
          </li>
          <li>
            <b>Keep the spacing.</b> Leave room around the switch, so each target stays at 1.5rem and apart from the others. The label and the status are part of the target.
          </li>
          <li>
            <b>Reflow.</b> The label must wrap at 320 CSS px and at 200% zoom, with no clipping.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>The switch has a visible, descriptive label that names the setting, not the state.</li>
          <li>Tab reaches it, Space toggles it, and the focus ring is visible.</li>
          <li>A screen reader says the label, the role “switch”, the state and the caption.</li>
          <li>A disabled switch has the disabled attribute and is skipped by Tab.</li>
          <li>The control is at least 24 × 24 CSS px, and the text has at least 4.5:1 of contrast.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
