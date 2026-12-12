import { Eye, FileCode, Users } from 'lucide-react'
import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { SegmentedControl } from '../../../components/molecules/SegmentedControl/SegmentedControl.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const SEGMENTED = "import { SegmentedControl } from './components/molecules/SegmentedControl/SegmentedControl.tsx'"
const ICONS = "import { Eye, FileCode, Users } from 'lucide-react'"
const VIEWS = ['Preview', 'Raw', 'Blame']

function ControlledExample() {
  const [index, setIndex] = useState(0)
  return (
    <SegmentedControl aria-label="File view" onChange={setIndex}>
      {VIEWS.map((name, position) => (
        <SegmentedControl.Button key={name} selected={index === position}>
          {name}
        </SegmentedControl.Button>
      ))}
    </SegmentedControl>
  )
}

export function SegmentedControlOverviewPage() {
  return (
    <ComponentPage
      name="SegmentedControl"
      slug="segmentedcontrol"
      description="SegmentedControl is used to pick one choice from a short, linear set of related choices, and apply it at once"
      status="Ready"
      source="src/components/molecules/SegmentedControl"
      storybookId="molecules-segmentedcontrol"
    >
      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Compose the control with {c('SegmentedControl.Button')}. The {c('aria-label')} of the group is required. Without a{' '}
            {c('selected')} prop, the control keeps its own choice, and {c('defaultSelected')} picks the first one. If none has
            it, the first segment is chosen.
          </p>
          <CodeExample
            imports={[SEGMENTED]}
            name="DefaultSegmentedControl"
            code={`<SegmentedControl aria-label="File view">
  <SegmentedControl.Button defaultSelected>Preview</SegmentedControl.Button>
  <SegmentedControl.Button>Raw</SegmentedControl.Button>
  <SegmentedControl.Button>Blame</SegmentedControl.Button>
</SegmentedControl>`}
          >
            <SegmentedControl aria-label="File view">
              <SegmentedControl.Button defaultSelected>Preview</SegmentedControl.Button>
              <SegmentedControl.Button>Raw</SegmentedControl.Button>
              <SegmentedControl.Button>Blame</SegmentedControl.Button>
            </SegmentedControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="controlled" title="Controlled">
          <p>
            To keep the choice in your own state, pass {c('selected')} to each segment and update the state in {c('onChange')}, which
            receives the index of the segment that was chosen.
          </p>
          <CodeExample
            imports={[SEGMENTED, "import { useState } from 'react'"]}
            name="ControlledSegmentedControl"
            setup={`const views = ['Preview', 'Raw', 'Blame']
const [index, setIndex] = useState(0)`}
            code={`<SegmentedControl aria-label="File view" onChange={setIndex}>
  {views.map((name, position) => (
    <SegmentedControl.Button key={name} selected={index === position}>
      {name}
    </SegmentedControl.Button>
  ))}
</SegmentedControl>`}
          >
            <ControlledExample />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="leading-visuals" title="With leading icons">
          <p>
            {c('leadingVisual')} puts an icon before the text. Use it on every segment or on none. The icon is decorative:
            the text is the name.
          </p>
          <CodeExample
            imports={[ICONS, SEGMENTED]}
            name="SegmentedControlWithIcons"
            code={`<SegmentedControl aria-label="File view">
  <SegmentedControl.Button leadingVisual={Eye} defaultSelected>Preview</SegmentedControl.Button>
  <SegmentedControl.Button leadingVisual={FileCode}>Raw</SegmentedControl.Button>
  <SegmentedControl.Button leadingVisual={Users}>Blame</SegmentedControl.Button>
</SegmentedControl>`}
          >
            <SegmentedControl aria-label="File view">
              <SegmentedControl.Button leadingVisual={Eye} defaultSelected>Preview</SegmentedControl.Button>
              <SegmentedControl.Button leadingVisual={FileCode}>Raw</SegmentedControl.Button>
              <SegmentedControl.Button leadingVisual={Users}>Blame</SegmentedControl.Button>
            </SegmentedControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="icon-only" title="Icon only">
          <p>
            {c('SegmentedControl.IconButton')} shows only an icon. It needs an {c('aria-label')}, which is its name and its
            tooltip. Use it only when the icons are well known.
          </p>
          <CodeExample
            imports={[ICONS, SEGMENTED]}
            name="IconOnlySegmentedControl"
            code={`<SegmentedControl aria-label="File view">
  <SegmentedControl.IconButton icon={Eye} aria-label="Preview" defaultSelected />
  <SegmentedControl.IconButton icon={FileCode} aria-label="Raw" />
  <SegmentedControl.IconButton icon={Users} aria-label="Blame" />
</SegmentedControl>`}
          >
            <SegmentedControl aria-label="File view">
              <SegmentedControl.IconButton icon={Eye} aria-label="Preview" defaultSelected />
              <SegmentedControl.IconButton icon={FileCode} aria-label="Raw" />
              <SegmentedControl.IconButton icon={Users} aria-label="Blame" />
            </SegmentedControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="count" title="With a count">
          <p>{c('count')} adds a number next to the text, like how many items each segment holds.</p>
          <CodeExample
            imports={[SEGMENTED]}
            name="SegmentedControlWithCount"
            code={`<SegmentedControl aria-label="Status">
  <SegmentedControl.Button count={12} defaultSelected>Open</SegmentedControl.Button>
  <SegmentedControl.Button count={48}>Closed</SegmentedControl.Button>
</SegmentedControl>`}
          >
            <SegmentedControl aria-label="Status">
              <SegmentedControl.Button count={12} defaultSelected>Open</SegmentedControl.Button>
              <SegmentedControl.Button count={48}>Closed</SegmentedControl.Button>
            </SegmentedControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="full-width" title="Full width">
          <p>{c('fullWidth')} fills the width of the container, and the segments share it equally.</p>
          <CodeExample
            imports={[SEGMENTED]}
            name="FullWidthSegmentedControl"
            layout="column"
            code={`<SegmentedControl aria-label="File view" fullWidth>
  <SegmentedControl.Button defaultSelected>Preview</SegmentedControl.Button>
  <SegmentedControl.Button>Raw</SegmentedControl.Button>
</SegmentedControl>`}
          >
            <SegmentedControl aria-label="File view" fullWidth>
              <SegmentedControl.Button defaultSelected>Preview</SegmentedControl.Button>
              <SegmentedControl.Button>Raw</SegmentedControl.Button>
            </SegmentedControl>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="segmentedcontrol" title="SegmentedControl">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('aria-label'), c('string'), 'Required', 'Names the group for screen readers: “File view”.'],
              [c('children'), c('ReactNode'), 'Required', 'SegmentedControl.Button and SegmentedControl.IconButton.'],
              [c('onChange'), c('(selectedIndex: number) => void'), '–', 'Called with the index of the segment that was chosen.'],
              [c('fullWidth'), c('boolean'), c('false'), 'Fills the width of the container.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="segmentedcontrol-button" title="SegmentedControl.Button">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('string'), 'Required', 'The text: a noun or a short phrase.'],
              [c('leadingVisual'), c('LucideIcon'), '–', 'An icon before the text. All segments have one, or none.'],
              [c('count'), c('number | string'), '–', 'A number next to the text.'],
              [c('selected'), c('boolean'), '–', 'Marks the segment. For a controlled control; update it in onChange.'],
              [c('defaultSelected'), c('boolean'), c('false'), 'Marks the segment the first time, when the control keeps its own choice.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="segmentedcontrol-iconbutton" title="SegmentedControl.IconButton">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('icon'), c('LucideIcon'), 'Required', 'The icon, centered in the segment.'],
              [c('aria-label'), c('string'), 'Required', 'The accessible name and the tooltip.'],
              [c('selected'), c('boolean'), '–', 'Marks the segment. For a controlled control.'],
              [c('defaultSelected'), c('boolean'), c('false'), 'Marks the segment the first time.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
