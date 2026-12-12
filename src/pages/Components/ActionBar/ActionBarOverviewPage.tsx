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

const formatting = [
  { label: 'Bold', icon: Bold },
  { label: 'Italic', icon: Italic },
  { label: 'Code', icon: CodeIcon },
  { label: 'Link', icon: Link },
]

const FORMATTING = `[
  { label: 'Bold', icon: Bold },
  { label: 'Italic', icon: Italic },
  { label: 'Code', icon: Code },
  { label: 'Link', icon: Link },
]`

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
            Pass the actions as {c('items')}. Each item has a {c('label')} and an {c('icon')}. The label becomes the accessible
            name and the tooltip. The {c('aria-label')} names the whole bar and is required.
          </p>
          <CodeExample
            imports={[ICONS, ACTION_BAR]}
            name="DefaultActionBar"
            code={`<ActionBar aria-label="Text formatting" items={${FORMATTING}} />`}
          >
            <ActionBar aria-label="Text formatting" items={formatting} />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="size-variants" title="Size variants">
          <p>The three sizes follow the buttons: {c('sm')}, {c('md')} (the default) and {c('lg')}.</p>
          <CodeExample
            imports={[ICONS, ACTION_BAR]}
            name="ActionBarSizes"
            code={`<ActionBar aria-label="Small" size="sm" items={formatting} />
<ActionBar aria-label="Medium" size="md" items={formatting} />
<ActionBar aria-label="Large" size="lg" items={formatting} />`}
            layout="column"
          >
            <ActionBar aria-label="Small" size="sm" items={formatting} />
            <ActionBar aria-label="Medium" size="md" items={formatting} />
            <ActionBar aria-label="Large" size="lg" items={formatting} />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="with-dividers" title="With dividers">
          <p>
            An item with {c('divider: true')} draws a line between two groups of actions. Never put one at the start or at
            the end of the bar.
          </p>
          <CodeExample
            imports={["import { Archive, Heart, Paperclip, Pencil, Search } from 'lucide-react'", ACTION_BAR]}
            name="ActionBarWithDividers"
            code={`<ActionBar
  aria-label="Message actions"
  items={[
    { label: 'Search', icon: Search },
    { label: 'Edit', icon: Pencil },
    { label: 'Archive', icon: Archive },
    { divider: true },
    { label: 'Favorite', icon: Heart },
    { label: 'Attach file', icon: Paperclip },
  ]}
/>`}
          >
            <ActionBar
              aria-label="Message actions"
              items={[
                { label: 'Search', icon: Search },
                { label: 'Edit', icon: Pencil },
                { label: 'Archive', icon: Archive },
                { divider: true },
                { label: 'Favorite', icon: Heart },
                { label: 'Attach file', icon: Paperclip },
              ]}
            />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="text-buttons" title="With text buttons">
          <p>
            Set {c('display="text"')} to show the labels instead of icons. A bar shows icons or text, never both. See the
            guidelines.
          </p>
          <CodeExample
            imports={[ACTION_BAR]}
            name="TextActionBar"
            code={`<ActionBar
  aria-label="Job actions"
  display="text"
  items={[{ label: 'Edit' }, { label: 'Duplicate' }, { label: 'Export to CSV' }]}
/>`}
          >
            <ActionBar aria-label="Job actions" display="text" items={[{ label: 'Edit' }, { label: 'Duplicate' }, { label: 'Export to CSV' }]} />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="disabled" title="Disabled">
          <p>
            A disabled item stays in the tab order and is announced as dimmed, so people can still find it and read its tooltip.
            It ignores clicks.
          </p>
          <CodeExample
            imports={[ICONS, ACTION_BAR]}
            name="DisabledActionBar"
            code={`<ActionBar
  aria-label="Text formatting"
  items={[
    { label: 'Bold', icon: Bold },
    { label: 'Italic', icon: Italic },
    { label: 'Link', icon: Link, disabled: true },
  ]}
/>`}
          >
            <ActionBar
              aria-label="Text formatting"
              items={[
                { label: 'Bold', icon: Bold },
                { label: 'Italic', icon: Italic },
                { label: 'Link', icon: Link, disabled: true },
              ]}
            />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="overflow" title="Overflow">
          <p>
            Items that do not fit move into a “…” menu, in the same order. A divider between them stays in the menu. The
            example is in a 12rem column: resize the window to see more items collapse.
          </p>
          <CodeExample
            imports={["import { Bold, Code, Heart, Italic, Link, Paperclip, Search } from 'lucide-react'", ACTION_BAR]}
            name="OverflowActionBar"
            code={`<div style={{ width: '12rem' }}>
  <ActionBar
    aria-label="Text formatting"
    items={[
      { label: 'Bold', icon: Bold },
      { label: 'Italic', icon: Italic },
      { label: 'Code', icon: Code },
      { label: 'Link', icon: Link },
      { divider: true },
      { label: 'Favorite', icon: Heart },
      { label: 'Attach file', icon: Paperclip },
      { label: 'Search', icon: Search },
    ]}
  />
</div>`}
          >
            <div style={{ width: '12rem', padding: '0.5rem', border: 'var(--line-width) solid var(--color-border)' }}>
              <ActionBar
                aria-label="Text formatting"
                items={[
                  ...formatting,
                  { divider: true },
                  { label: 'Favorite', icon: Heart },
                  { label: 'Attach file', icon: Paperclip },
                  { label: 'Search', icon: Search },
                ]}
              />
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
              [c('items'), c('ActionBarItem[]'), 'Required', 'The buttons and dividers, in order.'],
              [c('display'), c("'icon' | 'text'"), c("'icon'"), 'Shows only icons, or only text.'],
              [c('size'), c("'sm' | 'md' | 'lg'"), c("'md'"), 'The size of the buttons.'],
              [c('moreLabel'), c('string'), c("'More actions'"), 'The name of the button that opens the overflow menu.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="item" title="Item">
          <p>An item is a button, or a divider.</p>
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('label'), c('string'), 'Required', 'The name of the action. It is the accessible name, the tooltip and the text in the overflow menu.'],
              [c('icon'), c('LucideIcon'), '–', 'Required when the bar shows icons.'],
              [c('disabled'), c('boolean'), c('false'), 'Dims the button and ignores clicks. It stays focusable.'],
              [c('onSelect'), c('() => void'), '–', 'Runs when the button is activated, in the bar or in the menu.'],
              [c('divider'), c('true'), '–', 'Makes the item a divider. It takes no other prop.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
