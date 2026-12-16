import { useRef, useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { ActionList } from '../../../components/molecules/ActionList/ActionList.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { Overlay } from '../../../components/molecules/Overlay/Overlay.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const REACT = "import { useRef, useState } from 'react'"
const IMPORT = "import { Overlay } from './components/molecules/Overlay/Overlay.tsx'"
const BUTTON = "import { Button } from './components/atoms/Button/Button.tsx'"
const LIST = "import { ActionList } from './components/molecules/ActionList/ActionList.tsx'"

/** O ponto onde a superfície abre: logo abaixo do botão, medido na hora do clique. */
type At = { top: number; left: number } | null

function DialogDemo() {
  const [at, setAt] = useState<At>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const confirm = useRef<HTMLButtonElement>(null)
  const close = () => setAt(null)
  return (
    <>
      <Button
        ref={trigger}
        onClick={() => {
          const box = trigger.current!.getBoundingClientRect()
          setAt({ top: box.bottom + window.scrollY, left: box.left + window.scrollX })
        }}
      >
        Open overlay
      </Button>
      {at && (
        <Overlay
          role="dialog"
          aria-label="Confirm the change"
          top={at.top}
          left={at.left}
          inPage
          width="small"
          trapFocus
          initialFocusRef={confirm}
          returnFocusRef={trigger}
          ignoreClickRefs={[trigger]}
          onEscape={close}
          onClickOutside={close}
        >
          <div style={{ display: 'grid', gap: '0.75rem', padding: '1rem' }}>
            <p style={{ margin: 0 }}>Apply the change?</p>
            <Button onClick={close}>Cancel</Button>
            <Button ref={confirm} variant="primary" onClick={close}>Apply</Button>
          </div>
        </Overlay>
      )}
    </>
  )
}

function MenuDemo() {
  const [at, setAt] = useState<At>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const close = () => setAt(null)
  return (
    <>
      <Button
        ref={trigger}
        onClick={() => {
          const box = trigger.current!.getBoundingClientRect()
          setAt({ top: box.bottom + window.scrollY, left: box.left + window.scrollX })
        }}
      >
        Open overlay
      </Button>
      {at && (
        <Overlay role="menu" aria-label="Actions" top={at.top} left={at.left} inPage returnFocusRef={trigger} ignoreClickRefs={[trigger]} onEscape={close} onClickOutside={close}>
          <ActionList>
            <ActionList.Item onSelect={close}>Copy link</ActionList.Item>
            <ActionList.Item onSelect={close}>Edit</ActionList.Item>
            <ActionList.Item onSelect={close}>Duplicate</ActionList.Item>
          </ActionList>
        </Overlay>
      )}
    </>
  )
}

export function OverlayOverviewPage() {
  return (
    <ComponentPage
      name="Overlay"
      slug="overlay"
      description="Overlay components codify design patterns related to floating surfaces such as dialogs and menus"
      status="Experimental"
      source="src/components/molecules/Overlay"
      storybookId="molecules-overlay"
    >
      <p>
        Overlay is the floating surface that menus, popovers and dialogs are made of. It handles what all of them need: Esc,
        a click outside, focus that goes in and comes back, and, if asked, focus that stays inside.
      </p>
      <p>
        <b>It is a private API.</b> It is meant to be composed by other components, not used on its own. For a surface next to
        an element, use the {c('AnchoredOverlay')}. For a window that takes over the page, use the {c('Dialog')}.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="how-it-opens" title="Existing is being open">
          <p>
            An Overlay does not have an {c('open')} prop. Render it to show it, and stop rendering it to close it. You decide
            where it goes with {c('top')} and {c('left')}, in pixels of the window. Those are values that only exist at run
            time, usually measured from an element.
          </p>
        </DocsSubsection>

        <DocsSubsection id="dialog" title="Dialog overlay">
          <p>
            A surface with something to decide. {c('trapFocus')} keeps Tab inside, {c('initialFocusRef')} chooses where focus
            starts, and {c('returnFocusRef')} chooses where it goes back to. {c('ignoreClickRefs')} keeps the button that
            opens it from closing and opening it again in the same click.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, BUTTON]}
            name="DialogOverlay"
            setup={`const [at, setAt] = useState<{ top: number; left: number } | null>(null)
const trigger = useRef<HTMLButtonElement>(null)
const confirm = useRef<HTMLButtonElement>(null)
const close = () => setAt(null)`}
            code={`<Button
  ref={trigger}
  onClick={() => {
    const box = trigger.current!.getBoundingClientRect()
    setAt({ top: box.bottom + window.scrollY, left: box.left + window.scrollX })
  }}
>
  Open overlay
</Button>
{at && (
  <Overlay
    role="dialog"
    aria-label="Confirm the change"
    top={at.top}
    left={at.left}
    inPage
    width="small"
    trapFocus
    initialFocusRef={confirm}
    returnFocusRef={trigger}
    ignoreClickRefs={[trigger]}
    onEscape={close}
    onClickOutside={close}
  >
    <p>Apply the change?</p>
    <Button onClick={close}>Cancel</Button>
    <Button ref={confirm} variant="primary" onClick={close}>Apply</Button>
  </Overlay>
)}`}
          >
            <DialogDemo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="menu" title="Menu overlay">
          <p>
            With {c('role="menu"')}, the surface holds a list of actions. It has no {c('trapFocus')}: a menu closes when focus
            leaves it.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, BUTTON, LIST]}
            name="MenuOverlay"
            setup={`const [at, setAt] = useState<{ top: number; left: number } | null>(null)
const trigger = useRef<HTMLButtonElement>(null)
const close = () => setAt(null)`}
            code={`<Button
  ref={trigger}
  onClick={() => {
    const box = trigger.current!.getBoundingClientRect()
    setAt({ top: box.bottom + window.scrollY, left: box.left + window.scrollX })
  }}
>
  Open overlay
</Button>
{at && (
  <Overlay
    role="menu"
    aria-label="Actions"
    top={at.top}
    left={at.left}
    inPage
    returnFocusRef={trigger}
    ignoreClickRefs={[trigger]}
    onEscape={close}
    onClickOutside={close}
  >
    <ActionList>
      <ActionList.Item onSelect={close}>Copy link</ActionList.Item>
      <ActionList.Item onSelect={close}>Edit</ActionList.Item>
      <ActionList.Item onSelect={close}>Duplicate</ActionList.Item>
    </ActionList>
  </Overlay>
)}`}
          >
            <MenuDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="behavior" title="What it does">
        <DocsTable
          columns={['Behavior', 'Description']}
          rows={[
            ['Layers', 'Only the top layer answers to Esc and to a click outside. A dialog on top of a menu is closed first.'],
            ['Esc', 'Calls onEscape. Nothing closes by itself: you stop rendering the Overlay.'],
            ['Click outside', 'Calls onClickOutside, except on the Overlay itself and on the elements in ignoreClickRefs.'],
            ['Focus in', 'Goes to initialFocusRef, or to the first element that Tab reaches, or to the Overlay itself.'],
            ['Focus back', 'Goes to returnFocusRef, or to the element that had focus before it opened. preventFocusOnClose turns it off.'],
            ['Focus trap', 'With trapFocus, Tab and Shift+Tab go around inside the Overlay, and focus that leaves is brought back.'],
            ['Where it renders', 'In the body of the page, outside any container that could clip it.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="overlay-props" title="Overlay">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('ReactNode'), 'Required', 'The content.'],
              [c('onEscape'), c('() => void'), '–', 'Called when Esc is pressed, if this is the top layer. Usually closes the Overlay.'],
              [c('onClickOutside'), c('() => void'), '–', 'Called on a click outside, if this is the top layer. Usually closes the Overlay.'],
              [c('ignoreClickRefs'), c('RefObject<HTMLElement>[]'), '–', 'Elements where a click does not count as outside. Usually the button that opens it.'],
              [c('initialFocusRef'), c('RefObject<HTMLElement>'), '–', 'Who gets focus when it opens.'],
              [c('returnFocusRef'), c('RefObject<HTMLElement>'), '–', 'Who gets focus when it closes. The default is whoever had it before.'],
              [c('preventFocusOnClose'), c('boolean'), c('false'), 'Does not return focus on close. You take care of it.'],
              [c('trapFocus'), c('boolean'), c('false'), 'Keeps Tab inside the Overlay.'],
              [c('modal'), c('boolean'), c('false'), 'Locks the scroll of the page and makes it inert. For a window that takes over, use Dialog.'],
              [c('role'), c("'dialog' | 'alertdialog' | 'menu' | 'listbox' | 'region'"), '–', 'The role. Usually dialog, or menu for a list of actions.'],
              [c('aria-label'), c('string'), '–', 'The name of the surface. Required, unless aria-labelledby gives one.'],
              [c('aria-labelledby'), c('string'), '–', 'The id of a visible title.'],
              [c('width'), c("'auto' | 'small' | 'medium' | 'large' | 'xlarge'"), c('auto'), 'small 20rem, medium 30rem, large 40rem, xlarge 60rem. Auto fits the content.'],
              [c('height'), c("'auto' | 'small' | 'medium' | 'large' | 'xlarge'"), c('auto'), 'small 16rem, medium 20rem, large 27rem, xlarge 37.5rem. Auto fits the content.'],
              [c('maxHeight'), c("'small' | 'medium' | 'large' | 'xlarge'"), 'Window', 'The same scale. Past it, the content scrolls.'],
              [c('visibility'), c("'visible' | 'hidden'"), c('visible'), 'Hidden is invisible and ignores clicks, but can be measured and can take focus. For measuring before showing.'],
              [c('top'), c('number'), c('0'), 'Distance from the top of the window, in pixels. With inPage, from the top of the page.'],
              [c('left'), c('number'), c('0'), 'Distance from the left of the window, in pixels. With inPage, from the left of the page.'],
              [c('inPage'), c('boolean'), c('false'), 'Scrolls with the page, under a sticky header. Without it the overlay stays put on the screen.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="not-built" title="Not in Breu yet">
        <p>
          The Primer component also takes {c('anchorSide')}, {c('position')}, {c('right')}, {c('bottom')}, {c('overflow')},
          {' '}{c('preventOverflow')}, {c('portalContainerName')} and {c('responsiveVariant')}. Breu has none of these. The
          position is always fixed to the window, and the Overlay is always in the body. For a surface that follows an element
          and flips when there is no room, use the {c('AnchoredOverlay')}.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
