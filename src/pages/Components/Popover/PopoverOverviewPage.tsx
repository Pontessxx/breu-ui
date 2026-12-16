import { useRef, useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { Popover, type PopoverCaret } from '../../../components/molecules/Popover/Popover.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const REACT = "import { useRef, useState } from 'react'"
const IMPORT = "import { Popover } from './components/molecules/Popover/Popover.tsx'"
const BUTTON = "import { Button } from './components/atoms/Button/Button.tsx'"

const CARETS: PopoverCaret[] = ['top', 'bottom', 'left', 'right', 'top-left', 'top-right', 'bottom-left', 'bottom-right', 'left-top', 'left-bottom', 'right-top', 'right-bottom']

function GuidedDemo() {
  const [open, setOpen] = useState(true)
  const trigger = useRef<HTMLButtonElement>(null)
  const gotIt = useRef<HTMLButtonElement>(null)
  const close = () => {
    setOpen(false)
    trigger.current?.focus()
  }
  return (
    <div style={{ display: 'grid', justifyItems: 'start', minHeight: '10rem', alignContent: 'start' }}>
      <Button ref={trigger} variant="primary" aria-expanded={open} onClick={() => setOpen(!open)}>New job</Button>
      <Popover relative open={open} caret="top-left">
        <Popover.Content role="dialog" aria-label="Add a job" ignoreClickRefs={[trigger]} onEscape={close} onClickOutside={close}>
          <p style={{ margin: '0 0 0.75rem' }}>Add a job you applied to, and follow every step of it.</p>
          <Button ref={gotIt} size="sm" onClick={close}>Got it</Button>
        </Popover.Content>
      </Popover>
    </div>
  )
}

export function PopoverOverviewPage() {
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
        Popover calls attention to an element of the interface, with a caret that points at it. It is only the surface: it is
        up to you to open it, place it, move focus and close it. See the Accessibility page.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            {c('open')} shows it. {c('relative')} keeps it in the flow of the page, where you put it. Without {c('relative')}
            it is absolute, and you place it, for example with {c('style')}.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="DefaultPopover"
            code={`<Popover relative open>
  <Popover.Content>Popover content</Popover.Content>
</Popover>`}
          >
            <Popover relative open>
              <Popover.Content>Popover content</Popover.Content>
            </Popover>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="carets" title="Caret position">
          <p>
            {c('caret')} says where the triangle is, and so on which side of the element the popover goes. The default is{' '}
            {c('top')}: the popover is below the element, and the caret points up. The names with two words move the caret to
            a corner.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="PopoverCarets"
            code={`<Popover relative open caret="bottom-left">
  <Popover.Content width="xsmall">bottom-left</Popover.Content>
</Popover>`}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(17rem, 1fr))', gap: '2rem', width: '100%', padding: '1rem' }}>
              {CARETS.map((caret) => (
                <Popover key={caret} relative open caret={caret}>
                  <Popover.Content width="xsmall">{caret}</Popover.Content>
                </Popover>
              ))}
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="width" title="Width and height">
          <p>
            {c('width')} on the content takes {c('xsmall')} (16rem), {c('small')} (20rem, the default), {c('medium')},
            {' '}{c('large')} and {c('xlarge')}, or {c('auto')}. {c('height')} is {c('fit-content')} by default. When the
            content is taller, {c('overflow')} decides: it scrolls by default, which clips the caret.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="PopoverWithSize"
            code={`<Popover relative open>
  <Popover.Content width="medium" height="small">
    …
  </Popover.Content>
</Popover>`}
          >
            <Popover relative open>
              <Popover.Content width="medium" height="small">
                {Array.from({ length: 6 }, (_, index) => <p key={index} style={{ margin: '0 0 0.75rem' }}>A line of a content that is taller than the popover.</p>)}
              </Popover.Content>
            </Popover>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="guided" title="With a button and a way to dismiss">
          <p>
            A popover that explains something needs a visible way to dismiss it, like “Got it”. {c('onEscape')} and
            {' '}{c('onClickOutside')} are called while it is open, and you close it. {c('ignoreClickRefs')} keeps the button
            that toggles it from closing and opening it again in one click. When it closes, send focus back to the button.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, BUTTON]}
            name="GuidedPopover"
            setup={`const [open, setOpen] = useState(true)
const trigger = useRef<HTMLButtonElement>(null)
const close = () => {
  setOpen(false)
  trigger.current?.focus()
}`}
            code={`<Button ref={trigger} variant="primary" aria-expanded={open} onClick={() => setOpen(!open)}>
  New job
</Button>
<Popover relative open={open} caret="top-left">
  <Popover.Content
    role="dialog"
    aria-label="Add a job"
    ignoreClickRefs={[trigger]}
    onEscape={close}
    onClickOutside={close}
  >
    <p>Add a job you applied to, and follow every step of it.</p>
    <Button size="sm" onClick={close}>Got it</Button>
  </Popover.Content>
</Popover>`}
          >
            <GuidedDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="popover-props" title="Popover">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('ReactNode'), 'Required', 'The Popover.Content.'],
              [c('open'), c('boolean'), c('false'), 'If it is shown.'],
              [c('caret'), c('PopoverCaret'), c('top'), 'top, bottom, left, right, top-left, top-right, bottom-left, bottom-right, left-top, left-bottom, right-top or right-bottom.'],
              [c('relative'), c('boolean'), c('false'), 'Stays in the flow of the page. Without it, it is absolute.'],
              [c('className'), c('string'), '–', 'A class on the popover.'],
              [c('style'), c('CSSProperties'), '–', 'Inline style. Use it to place an absolute popover.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="content-props" title="Popover.Content">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('ReactNode'), 'Required', 'The content.'],
              [c('width'), c("'xsmall' | 'small' | 'medium' | 'large' | 'xlarge' | 'auto'"), c('small'), 'xsmall 16rem, small 20rem, medium 30rem, large 40rem, xlarge 60rem.'],
              [c('height'), c("'small' | 'medium' | 'large' | 'xlarge' | 'fit-content' | 'auto'"), c('fit-content'), 'small 16rem, medium 20rem, large 27rem, xlarge 37.5rem.'],
              [c('overflow'), c("'auto' | 'hidden' | 'scroll' | 'visible'"), c('visible'), 'What happens to the content that does not fit. Defaults to auto when the height is fixed.'],
              [c('onClickOutside'), c('(event: PointerEvent) => void'), '–', 'Called on a click outside the content, while it is open.'],
              [c('onEscape'), c('(event: KeyboardEvent) => void'), '–', 'Called when Esc is pressed, while it is open.'],
              [c('ignoreClickRefs'), c('RefObject<HTMLElement>[]'), '–', 'Elements where a click does not count as outside.'],
              [c('role'), c("'dialog' | 'status' | 'complementary'"), '–', 'A role, if the content asks for one.'],
              [c('aria-label'), c('string'), '–', 'A name, usually with role dialog.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="not-built" title="Not in Breu yet">
        <p>
          Primer has {c('as')} on both parts, to change the HTML element, and a related PointerBox. Breu has neither. The
          Primer docs say the component does not handle Esc, yet list {c('onEscape')}. In Breu, {c('onEscape')} and
          {' '}{c('onClickOutside')} are called by the component, and closing is up to you.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
