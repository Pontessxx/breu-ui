import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { Popover } from '../../../components/molecules/Popover/Popover.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function PopoverGuidelinesPage() {
  return (
    <ComponentPage
      name="Popover"
      slug="popover"
      description="Popover is used to bring attention to specific user interface elements"
      status="Experimental"
      source="src/components/molecules/Popover"
      storybookId="molecules-popover"
    >
      <p>
        Popover gives information or options that are about an element or a task. It is good for a light onboarding or for
        instructions, and it may have text, links or buttons.
      </p>

      <DocsSection id="anatomy" title="Anatomy">
        <div style={{ padding: '0.5rem 0 1rem' }}>
          <Popover relative open caret="top-left">
            <Popover.Content width="sm">
              <p style={{ margin: '0 0 0.75rem' }}>Content, with text, links or buttons.</p>
              <Button size="sm">Got it</Button>
            </Popover.Content>
          </Popover>
        </div>
        <DocsTable
          columns={['Part', 'Description']}
          rows={[
            ['Content', 'The surface, with a border, a raised background and a radius. It has the text and the controls.'],
            ['Caret', 'A triangle that points at the element that the popover is about. The default is at the top, in the center.'],
          ]}
        />
        <p>
          The caret has twelve positions: the four sides, and a corner for each side. Use the corner ones when the element is
          small or at the edge, so the caret still points at it.
        </p>
      </DocsSection>

      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li>
            <b>Use it sparingly.</b> Too many popovers overload people. Think about the other popovers on the page, and about
            one that shows up as soon as the page loads.
          </li>
          <li>
            <b>Do not put critical information in it.</b> A popover must not show errors, and must have a way to dismiss it.
          </li>
          <li>
            <b>Always give a visible way out.</b> A “Got it” or a close button. People should not have to find Esc.
          </li>
          <li>
            <b>Keep it out of containers that scroll.</b> The Popover is drawn where you put it, and you position it. Inside a
            table or a dialog body, the edge of that container can cut it. Place it outside the container, or use{' '}
            {c('AnchoredOverlay')}, which is drawn at the end of the page and follows its element, when it must open from
            something that scrolls.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="choosing" title="Popover, Tooltip or Dialog">
        <p>The Primer docs do not compare them. This is Breu’s way to choose.</p>
        <DocsTable
          columns={['Aspect', 'Tooltip', 'Popover', 'Dialog']}
          rows={[
            ['What it is', 'A short name or note for a control', 'An explanation or a choice about an element', 'A task that needs all the attention'],
            ['It opens', 'On hover and focus, by itself', 'When you decide, with a button or when the page loads', 'When you decide, with a button'],
            ['Content', 'Only text', 'Text, links and buttons', 'Anything, within reason'],
            ['The page behind', 'Stays usable', 'Stays usable', 'Inert and dark'],
            ['Focus', 'Does not move', 'You move it in and out', 'Trapped inside'],
            ['Use', c('Tooltip'), c('Popover'), c('Dialog')],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
