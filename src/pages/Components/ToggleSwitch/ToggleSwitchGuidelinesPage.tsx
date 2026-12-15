import { Checkbox } from '../../../components/atoms/Checkbox/Checkbox.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { ToggleSwitch } from '../../../components/atoms/ToggleSwitch/ToggleSwitch.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function ToggleSwitchGuidelinesPage() {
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
        Use a ToggleSwitch for a setting that is on or off and takes effect as soon as it is toggled, with no Save step. It
        works like a button that changes the setting.
      </p>

      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li>
            <b>Track.</b> The area the knob moves in, on the right. Its color shows on (green) and off (gray).
          </li>
          <li>
            <b>Knob.</b> The circle that moves to the end when it is on.
          </li>
          <li>
            <b>Label.</b> Required. It sits on the left, and the switch on the right.
          </li>
          <li>
            <b>Caption.</b> Optional, under the label.
          </li>
          <li>
            <b>Status.</b> Optional text, “On” or “Off”, before the switch.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="usage" title="Usage">
        <DocsSubsection id="label-and-caption" title="Label and caption">
          <p>
            Each switch has a short label that names the setting or the action, with a noun or a verb: “Discussions”,
            “Automatically watch repositories”. Do not describe the state, because the switch already shows it. Use the caption
            for the detail.
          </p>
          <DoDont
            do="A phrase with a noun or a verb."
            dont="A phrase that describes the state."
            doSample={<ToggleSwitch defaultChecked>Interview reminders</ToggleSwitch>}
            dontSample={<ToggleSwitch defaultChecked>Reminders are on</ToggleSwitch>}
          />
        </DocsSubsection>

        <DocsSubsection id="status" title="Status label">
          <p>
            The switch shows its state with color and position. Add {c('statusLabel')} when the setting matters, or when
            people may not tell the colors apart. Do not change “On” and “Off” unless the context is more specific.
          </p>
        </DocsSubsection>

        <DocsSubsection id="progressive-disclosure" title="Progressive disclosure">
          <p>
            A switch can show or hide content that depends on it, like the options of a feature that is turned on. The content
            that appears always comes after the switch.
          </p>
        </DocsSubsection>

        <DocsSubsection id="mixed-values" title="Mixed values">
          <p>
            Do not use a switch for a mixed value, like a group where only some options are on. For a group, use a button that
            turns the section on or off and remembers each option.
          </p>
        </DocsSubsection>

        <DocsSubsection id="toggle-switch-vs-checkbox" title="ToggleSwitch and Checkbox">
          <p>
            A ToggleSwitch saves at once. A Checkbox is a choice that needs an explicit Save. A ToggleSwitch never replaces a
            Checkbox in a form.
          </p>
          <DoDont
            do="A checkbox for a choice that is sent with a Save."
            dont="A switch for a choice that is sent later."
            doSample={<Checkbox>I accept the terms</Checkbox>}
            dontSample={<ToggleSwitch>I accept the terms</ToggleSwitch>}
          />
        </DocsSubsection>

        <DocsSubsection id="disabled" title="Disabled">
          <p>
            A disabled switch is out of the tab order, so say why it is off in a caption. Hide the setting when it never
            applies.
          </p>
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
