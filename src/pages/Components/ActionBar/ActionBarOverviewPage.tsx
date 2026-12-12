import { Archive, Bold, Code as CodeIcon, Heart, Italic, Link, Paperclip, Pencil, Search } from 'lucide-react'
import { ActionBar } from '../../../components/molecules/ActionBar/ActionBar.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const ACTION_BAR = "import { ActionBar } from './components/molecules/ActionBar/ActionBar.tsx'"
const ICONS = "import { Bold, Code, Italic, Link } from 'lucide-react'"

const formatting = (
  <>
    <ActionBar.IconButton icon={Bold} aria-label="Bold" />
    <ActionBar.IconButton icon={Italic} aria-label="Italic" />
    <ActionBar.IconButton icon={CodeIcon} aria-label="Code" />
    <ActionBar.IconButton icon={Link} aria-label="Link" />
  </>
)

const FORMATTING = `  <ActionBar.IconButton icon={Bold} aria-label="Bold" />
  <ActionBar.IconButton icon={Italic} aria-label="Italic" />
  <ActionBar.IconButton icon={Code} aria-label="Code" />
  <ActionBar.IconButton icon={Link} aria-label="Link" />`

export function ActionBarOverviewPage() {
  return (
    <ComponentPage
      name="ActionBar"
      slug="actionbar"
      description="ActionBar is a horizontal row of icon buttons with optional dividers and an overflow menu"
      status="Experimental"
      source="src/components/molecules/ActionBar"
      storybookId="molecules-actionbar"
    >
      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Compose the bar with {c('ActionBar.IconButton')}. Each one needs an {c('icon')} and an {c('aria-label')}, which
            is its accessible name and its tooltip. The {c('aria-label')} of the bar names the whole toolbar.
          </p>
          <CodeExample
            imports={[ICONS, ACTION_BAR]}
            name="DefaultActionBar"
            code={`<ActionBar aria-label="Text formatting">\n${FORMATTING}\n</ActionBar>`}
          >
            <ActionBar aria-label="Text formatting">{formatting}</ActionBar>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="size-variants" title="Size variants">
          <p>The three sizes follow the buttons: {c('sm')}, {c('md')} (the default) and {c('lg')}.</p>
          <CodeExample
            imports={[ICONS, ACTION_BAR]}
            name="ActionBarSizes"
            code={`<ActionBar aria-label="Small" size="sm">\n${FORMATTING}\n</ActionBar>\n<ActionBar aria-label="Large" size="lg">\n${FORMATTING}\n</ActionBar>`}
            layout="column"
          >
            <ActionBar aria-label="Small" size="sm">{formatting}</ActionBar>
            <ActionBar aria-label="Medium" size="md">{formatting}</ActionBar>
            <ActionBar aria-label="Large" size="lg">{formatting}</ActionBar>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="with-dividers" title="With dividers">
          <p>
            {c('ActionBar.Divider')} draws a line between two groups of actions. Never put one at the start or at the end of
            the bar.
          </p>
          <CodeExample
            imports={["import { Archive, Heart, Paperclip, Pencil, Search } from 'lucide-react'", ACTION_BAR]}
            name="ActionBarWithDividers"
            code={`<ActionBar aria-label="Message actions">
  <ActionBar.IconButton icon={Search} aria-label="Search" />
  <ActionBar.IconButton icon={Pencil} aria-label="Edit" />
  <ActionBar.IconButton icon={Archive} aria-label="Archive" />
  <ActionBar.Divider />
  <ActionBar.IconButton icon={Heart} aria-label="Favorite" />
  <ActionBar.IconButton icon={Paperclip} aria-label="Attach file" />
</ActionBar>`}
          >
            <ActionBar aria-label="Message actions">
              <ActionBar.IconButton icon={Search} aria-label="Search" />
              <ActionBar.IconButton icon={Pencil} aria-label="Edit" />
              <ActionBar.IconButton icon={Archive} aria-label="Archive" />
              <ActionBar.Divider />
              <ActionBar.IconButton icon={Heart} aria-label="Favorite" />
              <ActionBar.IconButton icon={Paperclip} aria-label="Attach file" />
            </ActionBar>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="text-buttons" title="With text buttons">
          <p>
            {c('ActionBar.Button')} shows a text label. A bar has icon buttons or text buttons, never both. See the
            guidelines.
          </p>
          <CodeExample
            imports={[ACTION_BAR]}
            name="TextActionBar"
            code={`<ActionBar aria-label="Job actions">
  <ActionBar.Button>Edit</ActionBar.Button>
  <ActionBar.Button>Duplicate</ActionBar.Button>
  <ActionBar.Button>Export to CSV</ActionBar.Button>
</ActionBar>`}
          >
            <ActionBar aria-label="Job actions">
              <ActionBar.Button>Edit</ActionBar.Button>
              <ActionBar.Button>Duplicate</ActionBar.Button>
              <ActionBar.Button>Export to CSV</ActionBar.Button>
            </ActionBar>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="disabled" title="Disabled">
          <p>
            A disabled button stays in the tab order and is announced as dimmed, so people can still find it and read its
            tooltip. It ignores clicks.
          </p>
          <CodeExample
            imports={[ICONS, ACTION_BAR]}
            name="DisabledActionBar"
            code={`<ActionBar aria-label="Text formatting">
  <ActionBar.IconButton icon={Bold} aria-label="Bold" />
  <ActionBar.IconButton icon={Italic} aria-label="Italic" />
  <ActionBar.IconButton icon={Link} aria-label="Link" disabled />
</ActionBar>`}
          >
            <ActionBar aria-label="Text formatting">
              <ActionBar.IconButton icon={Bold} aria-label="Bold" />
              <ActionBar.IconButton icon={Italic} aria-label="Italic" />
              <ActionBar.IconButton icon={Link} aria-label="Link" disabled />
            </ActionBar>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="overflow" title="Overflow">
          <p>
            Buttons that do not fit move into a “…” menu, in the same order, with their labels as text. A divider between them
            stays in the menu. The example is in a 12rem column: resize the window to see more buttons collapse.
          </p>
          <CodeExample
            imports={["import { Bold, Code, Heart, Italic, Link, Paperclip, Search } from 'lucide-react'", ACTION_BAR]}
            name="OverflowActionBar"
            code={`<div style={{ width: '12rem' }}>
  <ActionBar aria-label="Text formatting">
${FORMATTING}
    <ActionBar.Divider />
    <ActionBar.IconButton icon={Heart} aria-label="Favorite" />
    <ActionBar.IconButton icon={Paperclip} aria-label="Attach file" />
    <ActionBar.IconButton icon={Search} aria-label="Search" />
  </ActionBar>
</div>`}
          >
            <div style={{ width: '12rem', padding: '0.5rem', border: 'var(--line-width) solid var(--color-border)' }}>
              <ActionBar aria-label="Text formatting">
                {formatting}
                <ActionBar.Divider />
                <ActionBar.IconButton icon={Heart} aria-label="Favorite" />
                <ActionBar.IconButton icon={Paperclip} aria-label="Attach file" />
                <ActionBar.IconButton icon={Search} aria-label="Search" />
              </ActionBar>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="actionbar" title="ActionBar">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('aria-label'), c('string'), 'Required', 'Names the toolbar for screen readers: “Text formatting”.'],
              [c('children'), c('ReactNode'), 'Required', 'ActionBar.IconButton, ActionBar.Button and ActionBar.Divider.'],
              [c('size'), c("'sm' | 'md' | 'lg'"), c("'md'"), 'The size of the buttons.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="actionbar-iconbutton" title="ActionBar.IconButton">
          <p>Takes the props of an IconButton, except the style ones, which the bar sets.</p>
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('icon'), c('LucideIcon'), 'Required', 'The icon, centered in the button.'],
              [c('aria-label'), c('string'), 'Required', 'The accessible name, the tooltip and the text in the overflow menu.'],
              [c('disabled'), c('boolean'), c('false'), 'Dims the button and ignores clicks. It stays focusable.'],
              [c('onClick'), c('(event) => void'), '–', 'Runs when the button is activated, in the bar or in the menu.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="actionbar-button" title="ActionBar.Button">
          <p>Takes the props of a Button, except {c('size')}, {c('block')} and {c('loading')}.</p>
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('ReactNode'), 'Required', 'The label. It is also the text in the overflow menu.'],
              [c('leadingVisual'), c('LucideIcon'), '–', 'An icon before the label. It is also shown in the overflow menu.'],
              [c('trailingVisual'), c('LucideIcon'), '–', 'An icon after the label, like a chevron. Not shown in the overflow menu.'],
              [c('variant'), c("'secondary' | 'ghost' | 'danger'"), c("'secondary'"), 'Never primary: it competes with the main action.'],
              [c('disabled'), c('boolean'), c('false'), 'Dims the button and ignores clicks. It stays focusable.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="actionbar-divider" title="ActionBar.Divider">
          <p>It takes no props.</p>
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
