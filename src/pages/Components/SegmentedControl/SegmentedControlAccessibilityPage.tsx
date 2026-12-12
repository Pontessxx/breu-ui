import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function SegmentedControlAccessibilityPage() {
  return (
    <ComponentPage
      name="SegmentedControl"
      slug="segmentedcontrol"
      description="SegmentedControl is used to pick one choice from a short, linear set of related choices, and apply it at once"
      status="Ready"
      source="src/components/molecules/SegmentedControl"
      storybookId="molecules-segmentedcontrol"
    >
      <DocsSection id="role" title="Role">
        <p>
          The control is a list ({c('<ul>')}) of buttons, each in a list item. It is not a {c('radiogroup')}, because that
          pattern expects a Save button. It is not a {c('tablist')}, which is for tab panels, or a {c('toolbar')}, which is for
          buttons that run functions. Those roles have their own keyboard rules and would confuse people who use assistive
          technology.
        </p>
      </DocsSection>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>The list is named by the {c('aria-label')} of the control, which is required.</li>
          <li>
            The chosen segment has {c('aria-current="true"')} and the others have {c('aria-current="false"')}, so screen readers
            announce which one is on.
          </li>
          <li>A visual cue shows the chosen segment: a raised background and stronger text.</li>
          <li>An icon is hidden from screen readers. A segment with text is named by its text.</li>
          <li>An icon-only segment is named by its {c('aria-label')}, which is also its tooltip.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Action']}
          rows={[
            [c('Tab'), 'Moves focus through the segments, one by one, in the visual order.'],
            [c('Enter / Space'), 'Chooses the focused segment. On the segment that is already chosen, it does nothing.'],
          ]}
        />
        <p>
          The arrow keys do not move focus or change the choice. This is different from a radio group and from a toolbar, and it
          is on purpose: each segment is a button.
        </p>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Group label.</b> Always set {c('aria-label')} on the control.
          </li>
          <li>
            <b>Icon-only segments.</b> The {c('aria-label')} must say what the icon says. Voice control users say the name to
            choose the segment.
          </li>
          <li>
            <b>Number of segments.</b> Two to five with text, up to six with only icons. Do not hide segments in a narrow space.
          </li>
          <li>
            <b>Target size.</b> Each segment is at least 1.5rem (24px) tall, the minimum of WCAG 2.2 level AA.
          </li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
