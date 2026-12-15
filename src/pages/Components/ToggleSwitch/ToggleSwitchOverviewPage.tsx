import { Code } from '../../../components/atoms/Code/Code.tsx'
import { ToggleSwitch } from '../../../components/atoms/ToggleSwitch/ToggleSwitch.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

// O interruptor ocupa a largura toda do que o contém, com o rótulo à esquerda: o quadro limita a largura.
const frame = { width: '100%', maxWidth: '20rem' } as const

const TOGGLE = "import { ToggleSwitch } from './components/atoms/ToggleSwitch/ToggleSwitch.tsx'"

export function ToggleSwitchOverviewPage() {
  return (
    <ComponentPage
      name="ToggleSwitch"
      slug="toggleswitch"
      description="ToggleSwitch is used to immediately toggle a setting on or off"
      status="Ready"
      source="src/components/atoms/ToggleSwitch"
      storybookId="atoms-toggleswitch"
    >
      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            The text goes in {c('children')}. It is the label, so a click on it also toggles the switch. The switch needs a
            name: the track of an off switch has little contrast, so the label carries the meaning. Write the action or the setting,
            not the state.
          </p>
          <CodeExample imports={[TOGGLE]} name="DefaultToggleSwitch" code={`<ToggleSwitch>Interview reminders</ToggleSwitch>`}>
            <div style={frame}>
              <ToggleSwitch>Interview reminders</ToggleSwitch>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="with-caption" title="With a caption">
          <p>
            {c('caption')} describes the setting under the label. It is linked to the switch by {c('aria-describedby')}.
          </p>
          <CodeExample
            imports={[TOGGLE]}
            name="ToggleSwitchWithCaption"
            code={`<ToggleSwitch defaultChecked caption="We email you a day before each interview.">
  Interview reminders
</ToggleSwitch>`}
          >
            <div style={frame}>
              <ToggleSwitch defaultChecked caption="We email you a day before each interview.">
                Interview reminders
              </ToggleSwitch>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="size" title="Custom size">
          <p>Use {c('size="sm"')} in dense layouts. The row stays 1.5rem high, so the touch target does not shrink.</p>
          <CodeExample
            imports={[TOGGLE]}
            name="ToggleSwitchSizes"
            code={`<ToggleSwitch defaultChecked>Medium (default)</ToggleSwitch>
<ToggleSwitch defaultChecked size="sm">Small</ToggleSwitch>`}
          >
            <div style={frame}>
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                <ToggleSwitch defaultChecked>Medium (default)</ToggleSwitch>
                <ToggleSwitch defaultChecked size="sm">Small</ToggleSwitch>
              </div>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="status-label" title="With a status label">
          <p>
            {c('statusLabel')} adds “On” or “Off” in text, before the switch, so the state does not rely on color alone. For a more specific meaning, change the words with {c('labelOn')} and {c('labelOff')}, like
            “Show” and “Hide” for “Show images”.
          </p>
          <CodeExample
            imports={[TOGGLE]}
            name="ToggleSwitchWithStatus"
            code={`<ToggleSwitch statusLabel defaultChecked>Interview reminders</ToggleSwitch>

<ToggleSwitch statusLabel labelOn="Show" labelOff="Hide">Show images</ToggleSwitch>`}
          >
            <div style={frame}>
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                <ToggleSwitch statusLabel defaultChecked>Interview reminders</ToggleSwitch>
                <ToggleSwitch statusLabel labelOn="Show" labelOff="Hide">Show images</ToggleSwitch>
              </div>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="disabled" title="Disabled">
          <p>A disabled switch keeps its state, shows it dimmed and leaves the tab order.</p>
          <CodeExample
            imports={[TOGGLE]}
            name="DisabledToggleSwitch"
            code={`<ToggleSwitch disabled>Unavailable</ToggleSwitch>
<ToggleSwitch disabled defaultChecked>Unavailable and on</ToggleSwitch>`}
          >
            <div style={frame}>
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                <ToggleSwitch disabled>Unavailable</ToggleSwitch>
                <ToggleSwitch disabled defaultChecked>Unavailable and on</ToggleSwitch>
              </div>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="toggleswitch" title="ToggleSwitch">
          <p>Besides these, it takes the attributes of an {c('input')}, like {c('name')} and {c('onChange')}.</p>
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('ReactNode'), '–', 'The label. It names the action or the setting. Without it, pass aria-label or aria-labelledby.'],
              [c('caption'), c('ReactNode'), '–', 'Support text under the label, linked by aria-describedby.'],
              [c('checked'), c('boolean'), '–', 'On or off, when you control it. Use it with onChange.'],
              [c('defaultChecked'), c('boolean'), c('false'), 'The first state, when the switch keeps its own.'],
              [c('onChange'), c('(event) => void'), '–', 'Called when it is toggled. Read event.target.checked.'],
              [c('size'), c("'sm' | 'md'"), c("'md'"), 'The size of the track and the knob.'],
              [c('statusLabel'), c('boolean'), c('false'), 'Shows On or Off in text, before the switch.'],
              [c('labelOn'), c('string'), c("'On'"), 'The text of the on state. Change it only for a more specific context.'],
              [c('labelOff'), c('string'), c("'Off'"), 'The text of the off state.'],
              [c('disabled'), c('boolean'), c('false'), 'Turns the switch off.'],
              [c('ref'), c('Ref<HTMLInputElement>'), '–', 'A ref to the input.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
