import { Eye, FileCode, Users } from 'lucide-react'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { SegmentedControl } from '../../../components/molecules/SegmentedControl/SegmentedControl.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function SegmentedControlGuidelinesPage() {
  return (
    <ComponentPage
      name="SegmentedControl"
      slug="segmentedcontrol"
      description="SegmentedControl is used to pick one choice from a short, linear set of related choices, and apply it at once"
      status="Ready"
      source="src/components/molecules/SegmentedControl"
      storybookId="molecules-segmentedcontrol"
    >
      <p>
        Use a SegmentedControl to pick one option from a short set of related options, and apply it at once. It is like a radio
        group, but there is no form and no Save button.
      </p>

      <DocsSection id="usage" title="Usage">
        <DocsSubsection id="saved-settings" title="For settings that save on their own">
          <p>
            The choice takes effect when it is made, so use it for a setting that saves by itself. See the{' '}
            <Link inline to="/patterns/saving">Saving</Link> pattern.
          </p>
        </DocsSubsection>
        <DocsSubsection id="content-visibility" title="To change what is shown">
          <p>
            Good uses are a sort, a filter that has a segment for the whole list, and a format for the same content, like a
            period on a chart. A segment is a button: do not use it when choosing one changes the URL. For that, use{' '}
            {c('UnderlineTabs')} or links. See the <Link inline to="/patterns/navigation">Navigation</Link> pattern.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="content" title="Content">
        <DocsSubsection id="segments" title="Segments">
          <p>Use two to five segments with text, or up to six with only icons. For more options, use a Select or an ActionMenu.</p>
        </DocsSubsection>

        <DocsSubsection id="icons" title="Segment icons">
          <p>
            An icon is a cue for what the choice does. Use icons on all segments or on none. Do not change an icon to show
            which segment is chosen.
          </p>
          <DoDont
            wide
            do="An icon on every segment."
            dont="An icon on only some of them."
            doSample={
              <SegmentedControl aria-label="File view">
                <SegmentedControl.Button leadingVisual={Eye}>Preview</SegmentedControl.Button>
                <SegmentedControl.Button leadingVisual={FileCode}>Raw</SegmentedControl.Button>
                <SegmentedControl.Button leadingVisual={Users}>Blame</SegmentedControl.Button>
              </SegmentedControl>
            }
            dontSample={
              <SegmentedControl aria-label="File view">
                <SegmentedControl.Button leadingVisual={Eye}>Preview</SegmentedControl.Button>
                <SegmentedControl.Button>Raw</SegmentedControl.Button>
                <SegmentedControl.Button leadingVisual={Users}>Blame</SegmentedControl.Button>
              </SegmentedControl>
            }
          />
        </DocsSubsection>

        <DocsSubsection id="icon-only" title="Icon-only segments">
          <p>
            Use only icons when their meaning is obvious, and give every segment an {c('aria-label')}, which is also its
            tooltip. If an icon needs a guess, show the text.
          </p>
          <DoDont
            do="Well-known icons, each with a name."
            dont="Icons that need a guess, with no text."
            doSample={
              <SegmentedControl aria-label="File view">
                <SegmentedControl.IconButton icon={Eye} aria-label="Preview" />
                <SegmentedControl.IconButton icon={FileCode} aria-label="Raw" />
              </SegmentedControl>
            }
            dontSample={
              <SegmentedControl aria-label="File view">
                <SegmentedControl.IconButton icon={Users} aria-label="Blame" />
                <SegmentedControl.IconButton icon={FileCode} aria-label="Raw" />
                <SegmentedControl.IconButton icon={Eye} aria-label="Preview" />
              </SegmentedControl>
            }
          />
        </DocsSubsection>

        <DocsSubsection id="labels" title="Labels">
          <p>
            Use a noun or a short phrase: “Income”, “Last 30 days”. Do not use a verb or long text, and keep each label on one
            line.
          </p>
          <DoDont
            do="Short nouns."
            dont="Verbs and long text."
            doSample={
              <SegmentedControl aria-label="Filter transactions">
                <SegmentedControl.Button>All</SegmentedControl.Button>
                <SegmentedControl.Button>Income</SegmentedControl.Button>
                <SegmentedControl.Button>Expenses</SegmentedControl.Button>
              </SegmentedControl>
            }
            dontSample={
              <SegmentedControl aria-label="Filter transactions">
                <SegmentedControl.Button>Show everything</SegmentedControl.Button>
                <SegmentedControl.Button>Only what came in</SegmentedControl.Button>
              </SegmentedControl>
            }
          />
        </DocsSubsection>

        <DocsSubsection id="group-label" title="The group needs a name">
          <p>
            The {c('aria-label')} is required, even if you also show a visible label next to the control. It tells people what
            the choice is about.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="interaction" title="Interaction">
        <p>
          The segments exclude each other, and the choice applies at once, with no Save button. A choice is cleared only by
          choosing another segment.
        </p>
      </DocsSection>

      <DocsSection id="layout" title="Layout">
        <p>
          The control is as wide as its segments. Use {c('fullWidth')} when it sits in a narrow column, so it lines up with the
          fields around it. The control has no responsive mode yet: in a very narrow space, use only icons, or replace it
          with an ActionMenu.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
