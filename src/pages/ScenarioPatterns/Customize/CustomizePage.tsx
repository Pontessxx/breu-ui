import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Checkbox } from '../../../components/atoms/Checkbox/Checkbox.tsx'
import { ToggleSwitch } from '../../../components/atoms/ToggleSwitch/ToggleSwitch.tsx'
import { DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { SegmentedControl } from '../../../components/molecules/SegmentedControl/SegmentedControl.tsx'
import { ScenarioPage, Sample } from '../scenario.tsx'
import { c } from '../scenarios.tsx'

export function CustomizePage() {
  return (
    <ScenarioPage
      title="Customize"
      description="Change settings or appearance to suit a personal preference"
      intro={
        <p>
          Most preferences are small and low-stakes. Fit the control, the way it saves and the feedback to the weight of
          the decision.
        </p>
      }
      where={[
        'Choose the light or the dark theme.',
        'Show the chart by 6 or by 12 months.',
        'Turn payment reminders on or off.',
        'Choose the default currency or account.',
      ]}
      patterns={{
        forms: 'Group several preferences in one form.',
        saving: 'Apply a switch at once, and save a group with a button.',
      }}
      guidelines={[
        <>Check whether the preference already exists somewhere else before adding a new one.</>,
        <>Use the lightest control: a {c('ToggleSwitch')} or a {c('SegmentedControl')} for a small choice, a dialog for several options or to reorder things.</>,
        <>Match saving to the control: a switch and a segmented control save at once; checkboxes, radios and fields need a save button. See the Saving pattern.</>,
        <>Hide advanced options behind progressive disclosure.</>,
        <>If the change is out of view, announce it in a live region. If the save fails, keep the choice and show a {c('Banner')} in the critical state.</>,
      ]}
    >
      <DocsSubsection id="worth-customizing" title="Decide what is worth customizing">
        <p>
          Ship a good, accessible default first. Add a preference only for a real reason. Follow the settings of the system,
          like the color scheme, and never override a deliberate one, like reduced motion.
        </p>
      </DocsSubsection>

      <DocsSubsection id="match-surface" title="Match the surface to the complexity of the choice">
        <p>One preference is a control in place. Several become a form. Avoid a wizard for a single preference.</p>
      </DocsSubsection>

      <DocsSubsection id="match-saving" title="Match saving to the kind of control">
        <DoDont
          do="Let a switch or a segmented control apply at once."
          dont="Auto-save a group of checkboxes."
          doSample={
            <Sample column>
              <ToggleSwitch defaultChecked>Payment reminders</ToggleSwitch>
              <SegmentedControl aria-label="Chart period"><SegmentedControl.Button>6M</SegmentedControl.Button><SegmentedControl.Button>12M</SegmentedControl.Button></SegmentedControl>
            </Sample>
          }
          dontSample={
            <Sample column>
              <Checkbox defaultChecked>Email</Checkbox>
              <Checkbox>Push notifications</Checkbox>
            </Sample>
          }
        />
        <p>When a form has several controls, offer a way to reset them to the default.</p>
      </DocsSubsection>

      <DocsSubsection id="confirm-change" title="Confirm the change took effect">
        <p>
          When the result is visible, the selected state is enough. When it is not, announce it. Do not rely on color alone,
          and do not make the person reload the page.
        </p>
      </DocsSubsection>

      <DocsSubsection id="next-to-it" title="Put the control next to what it changes">
        <p>
          A preference that changes one view goes in that view, like the period above the chart. Link to settings that live
          in one central place, and save preferences to the account, so they follow the person to other devices.
        </p>
        <DoDont
          do="Put the period control on top of the chart it changes."
          dont="Send the person to a settings page to change one chart."
          doSample={<SegmentedControl aria-label="Balance period"><SegmentedControl.Button>6M</SegmentedControl.Button><SegmentedControl.Button>12M</SegmentedControl.Button></SegmentedControl>}
          dontSample={<Button variant="ghost">Go to chart settings</Button>}
        />
      </DocsSubsection>
    </ScenarioPage>
  )
}
