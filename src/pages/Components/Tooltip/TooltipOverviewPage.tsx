import { Heart, Pencil, Share2 } from 'lucide-react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { IconButton } from '../../../components/atoms/IconButton/IconButton.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { Tooltip } from '../../../components/molecules/Tooltip/Tooltip.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { Tooltip } from './components/molecules/Tooltip/Tooltip.tsx'"
const BUTTON = "import { Button } from './components/atoms/Button/Button.tsx'"
const ICON = "import { IconButton } from './components/atoms/IconButton/IconButton.tsx'"

const frame = { minHeight: '8rem', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' } as const

export function TooltipOverviewPage() {
  return (
    <ComponentPage
      name="Tooltip"
      slug="tooltip"
      description="Tooltips add additional context to interactive UI elements and appear on mouse hover or keyboard focus"
      status="Experimental"
      source="src/components/molecules/Tooltip"
      storybookId="molecules-tooltip"
    >
      <p>
        A tooltip adds context to an interactive element. It shows when the mouse is over the element or when it has keyboard
        focus. <b>Use it as a last resort:</b> it is hidden by default, and there is often nothing that says it exists. See
        the alternatives in the Guidelines.
      </p>
      <p>
        By default it shows below the element, centered. It goes where there is room and never leaves the window.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Wrap one interactive element. {c('text')} is what the tooltip says. By default it is a description: it adds to what
            the element already says, and a screen reader reads it after the name.
          </p>
          <CodeExample
            imports={[IMPORT, BUTTON]}
            name="DefaultTooltip"
            code={`<Tooltip text="Saves the job to your list">
  <Button>Save job</Button>
</Tooltip>`}
          >
            <div style={frame}>
              <Tooltip text="Saves the job to your list">
                <Button>Save job</Button>
              </Tooltip>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="label" title="As a label">
          <p>
            {c('type="label"')} gives the element its name. It is for a control with no visible text, like a button with an
            icon: the tooltip shows the label that screen readers already read. Do not use it on a control that already has
            visible text.
          </p>
          <CodeExample
            imports={["import { Pencil } from 'lucide-react'", IMPORT, ICON]}
            name="LabelTooltip"
            code={`<Tooltip text="Edit job" type="label">
  <IconButton icon={Pencil} aria-label="Edit job" />
</Tooltip>`}
          >
            <div style={frame}>
              <Tooltip text="Edit job" type="label">
                <IconButton icon={Pencil} aria-label="Edit job" />
              </Tooltip>
              <Tooltip text="Favorite" type="label">
                <IconButton icon={Heart} aria-label="Favorite" />
              </Tooltip>
              <Tooltip text="Share" type="label">
                <IconButton icon={Share2} aria-label="Share" />
              </Tooltip>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="direction" title="Direction">
          <p>
            {c('direction')} says where the tooltip shows: {c('n')}, {c('ne')}, {c('e')}, {c('se')}, {c('s')}, {c('sw')},
            {' '}{c('w')} and {c('nw')}. {c('s')} is below, centered. {c('se')} is below, with the left edges together.
            If there is no room on that side, it goes to the opposite one.
          </p>
          <CodeExample
            imports={[IMPORT, BUTTON]}
            name="TooltipDirections"
            code={`<Tooltip text="This is a tooltip" direction="e">
  <Button>Hover me</Button>
</Tooltip>`}
          >
            <div style={{ ...frame, minHeight: '10rem' }}>
              {(['n', 'ne', 'e', 'se', 's', 'sw', 'w', 'nw'] as const).map((direction) => (
                <Tooltip key={direction} text={`Direction ${direction}`} direction={direction}>
                  <Button size="sm">{direction}</Button>
                </Tooltip>
              ))}
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="delay" title="Delay">
          <p>
            {c('delay')} is how long the mouse waits over the element before the tooltip shows: {c('short')} is 50ms (the
            default), {c('medium')} is 400ms and {c('long')} is 1200ms. With the keyboard it shows at once.
          </p>
          <CodeExample
            imports={[IMPORT, BUTTON]}
            name="TooltipWithDelay"
            code={`<Tooltip text="Shows after 1.2 seconds" delay="long">
  <Button>Hover me</Button>
</Tooltip>`}
          >
            <div style={frame}>
              {(['short', 'medium', 'long'] as const).map((delay) => (
                <Tooltip key={delay} text={`Delay ${delay}`} delay={delay}>
                  <Button size="sm">{delay}</Button>
                </Tooltip>
              ))}
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="keybinding" title="With a keyboard shortcut">
          <p>
            {c('keybindingHint')} shows the shortcut in the tooltip. Write the keys with {c('+')}. A list shows several,
            separated by “or”. The tooltip only shows the shortcut: it does not make it work.
          </p>
          <CodeExample
            imports={[IMPORT, BUTTON]}
            name="TooltipWithKeybinding"
            code={`<Tooltip text="Search jobs" keybindingHint="Control+K">
  <Button>Search</Button>
</Tooltip>`}
          >
            <div style={frame}>
              <Tooltip text="Search jobs" keybindingHint="Control+K">
                <Button>Search</Button>
              </Tooltip>
              <Tooltip text="Command menu" keybindingHint={['Control+K', 'Command+K']}>
                <Button>Commands</Button>
              </Tooltip>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="tooltip-props" title="Tooltip">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('text'), c('string'), 'Required', 'The text. Only text: the structure does not reach a screen reader.'],
              [c('children'), c('ReactElement'), 'Required', 'One interactive element: a button or a link.'],
              [c('type'), c("'label' | 'description'"), c('description'), 'Label names the element. Description adds to what it says.'],
              [c('direction'), c("'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w' | 'nw'"), c('s'), 'Where it shows, relative to the element.'],
              [c('delay'), c("'short' | 'medium' | 'long'"), c('short'), '50ms, 400ms or 1200ms with the mouse.'],
              [c('keybindingHint'), c('string | string[]'), '–', 'A shortcut, like Control+K. A list shows several.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="not-built" title="Not in Breu yet">
        <p>
          Breu does not read the {c('KeybindingHint')} syntax of Primer: it splits the keys on {c('+')} and shows each one as
          written. The {c('IconButton')} still shows its name with the {c('title')} of the browser. Replace it with this
          Tooltip when you want the same look everywhere.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
