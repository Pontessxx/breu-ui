import { useRef, useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { AnchoredOverlay, type AnchoredOverlayProps } from '../../../components/molecules/AnchoredOverlay/AnchoredOverlay.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const REACT = "import { useState } from 'react'"
const IMPORT = "import { AnchoredOverlay } from './components/molecules/AnchoredOverlay/AnchoredOverlay.tsx'"
const BUTTON = "import { Button } from './components/atoms/Button/Button.tsx'"

const frame = { minHeight: '14rem', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' } as const

function Demo(props: Partial<AnchoredOverlayProps>) {
  const [open, setOpen] = useState(false)
  return (
    <div style={frame}>
      <AnchoredOverlay
        aria-label="Details"
        {...props}
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        renderAnchor={(anchor) => <Button {...anchor}>Toggle overlay</Button>}
      >
        <div style={{ display: 'grid', gap: '0.75rem', padding: '1rem' }}>
          <span>Anchored overlay content</span>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </div>
      </AnchoredOverlay>
    </div>
  )
}

const APPLICATIONS = [
  'Frontend Engineer', 'Product Designer', 'UX Researcher', 'Design Engineer', 'Web Developer', 'Mobile Developer',
  'Data Analyst', 'QA Engineer', 'Technical Writer', 'Product Manager', 'Support Engineer', 'DevOps Engineer',
]

/** Conteúdo mais alto que o overlay, para mostrar a rolagem que a altura fixa traz. */
function SizeDemo() {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ ...frame, minHeight: '22rem', alignItems: 'flex-start', paddingBlockStart: '1rem' }}>
      <AnchoredOverlay
        aria-label="Applications"
        width="small"
        height="small"
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        renderAnchor={(anchor) => <Button {...anchor}>Show applications</Button>}
      >
        <ul style={{ margin: 0, padding: '0.5rem 1rem', listStyle: 'none' }}>
          {APPLICATIONS.map((job) => (
            <li key={job} style={{ paddingBlock: '0.5rem' }}>{job}</li>
          ))}
        </ul>
        <div style={{ display: 'grid', padding: '0 1rem 1rem' }}>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </div>
      </AnchoredOverlay>
    </div>
  )
}

function DetachedDemo() {
  const [open, setOpen] = useState(false)
  const target = useRef<HTMLSpanElement>(null)
  return (
    <div style={{ ...frame, flexDirection: 'column', gap: '1rem' }}>
      <span ref={target}>The overlay opens next to this text.</span>
      <Button onClick={() => setOpen(!open)}>{open ? 'Hide' : 'Show'} details</Button>
      <AnchoredOverlay aria-label="Details" open={open} onClose={() => setOpen(false)} renderAnchor={null} anchorRef={target} side="outside-right">
        <div style={{ padding: '1rem' }}>A detached anchor.</div>
      </AnchoredOverlay>
    </div>
  )
}

export function AnchoredOverlayOverviewPage() {
  return (
    <ComponentPage
      name="AnchoredOverlay"
      slug="anchoredoverlay"
      description="AnchoredOverlay opens an Overlay relative to the anchor position"
      status="Experimental"
      source="src/components/molecules/AnchoredOverlay"
      storybookId="molecules-anchoredoverlay"
    >
      <p>
        AnchoredOverlay gives you an anchor, and a floating surface that opens next to it and stays next to it. It can be
        opened and moved through with the keyboard and with the mouse. It is made from the {c('Overlay')}.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            You keep the {c('open')} state. {c('renderAnchor')} draws the element that opens it: spread the props it receives
            onto that element, and it gets a name, an expanded state, and the keyboard. {c('onOpen')} and {c('onClose')} say
            how the person asked, with a gesture.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, BUTTON]}
            name="DefaultAnchoredOverlay"
            setup="const [open, setOpen] = useState(false)"
            code={`<AnchoredOverlay
  aria-label="Details"
  open={open}
  onOpen={() => setOpen(true)}
  onClose={() => setOpen(false)}
  renderAnchor={(anchor) => <Button {...anchor}>Toggle overlay</Button>}
>
  <span>Anchored overlay content</span>
  <Button onClick={() => setOpen(false)}>Close</Button>
</AnchoredOverlay>`}
          >
            <Demo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="size" title="Width and height">
          <p>
            {c('width')} and {c('height')} use the scale of overlays: small, medium, large and xlarge. The content scrolls when
            it does not fit.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, BUTTON]}
            name="AnchoredOverlayWithSize"
            setup={"const [open, setOpen] = useState(false)\nconst applications = ['Frontend Engineer', 'Product Designer', 'UX Researcher']"}
            code={`<AnchoredOverlay
  aria-label="Applications"
  width="small"
  height="small"
  open={open}
  onOpen={() => setOpen(true)}
  onClose={() => setOpen(false)}
  renderAnchor={(anchor) => <Button {...anchor}>Show applications</Button>}
>
  <ul>
    {applications.map((job) => <li key={job}>{job}</li>)}
  </ul>
  <Button onClick={() => setOpen(false)}>Close</Button>
</AnchoredOverlay>`}
          >
            <SizeDemo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="position" title="Custom positioning">
          <p>
            {c('side')} is the side of the anchor where the overlay goes, and {c('align')} is how it lines up with the anchor
            along that side. {c('anchorOffset')} is the distance to the anchor, and {c('alignmentOffset')} pushes it inward from
            the aligned edge. Both are in rem. If the overlay does not fit on the side you chose, it goes to the opposite side
            when there is more room there.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, BUTTON]}
            name="AnchoredOverlayWithPosition"
            setup="const [open, setOpen] = useState(false)"
            code={`<AnchoredOverlay
  aria-label="Details"
  side="outside-right"
  align="end"
  anchorOffset={1.25}
  alignmentOffset={0.25}
  open={open}
  onOpen={() => setOpen(true)}
  onClose={() => setOpen(false)}
  renderAnchor={(anchor) => <Button {...anchor}>Toggle overlay</Button>}
>
  …
</AnchoredOverlay>`}
          >
            <Demo side="outside-right" align="end" anchorOffset={1.25} alignmentOffset={0.25} />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="detached" title="A detached anchor">
          <p>
            When the element that opens the overlay is not the one it points at, pass {c('renderAnchor={null}')} and an{' '}
            {c('anchorRef')}. You open and close it with your own state.
          </p>
          <CodeExample
            imports={[REACT, "import { useRef } from 'react'", IMPORT, BUTTON]}
            name="DetachedAnchoredOverlay"
            setup={`const [open, setOpen] = useState(false)
const target = useRef<HTMLSpanElement>(null)`}
            code={`<span ref={target}>The overlay opens next to this text.</span>
<Button onClick={() => setOpen(!open)}>Show details</Button>
<AnchoredOverlay
  aria-label="Details"
  open={open}
  onClose={() => setOpen(false)}
  renderAnchor={null}
  anchorRef={target}
  side="outside-right"
>
  A detached anchor.
</AnchoredOverlay>`}
          >
            <DetachedDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="behavior" title="What it does">
        <DocsTable
          columns={['Gesture', 'Result']}
          rows={[
            ['Click on the anchor', 'Opens it, or closes it if it is open (anchor-click).'],
            ['Arrow Down on the anchor', 'Opens it (anchor-key-press). Enter and Space are a click on a button.'],
            ['Esc', 'Closes it (escape). Focus goes back to the anchor.'],
            ['Click outside', 'Closes it (click-outside). A click on the anchor is not outside: it toggles.'],
            ['Tab', 'Goes around inside the overlay. Focus does not leave until it closes.'],
            ['Scroll or resize', 'The overlay follows the anchor, and flips if the room changes.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="anchoredoverlay-props" title="AnchoredOverlay">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('open'), c('boolean'), 'Required', 'If the overlay is shown.'],
              [c('onOpen'), c("(gesture: 'anchor-click' | 'anchor-key-press') => void"), '–', 'Called when it is closed and someone asks to open it.'],
              [c('onClose'), c("(gesture: 'anchor-click' | 'click-outside' | 'escape') => void"), '–', 'Called when it is open and someone asks to close it.'],
              [c('renderAnchor'), c('(props: AnchorProps) => ReactElement | null'), 'Required', 'Draws the anchor. Spread the props on it. With null, anchorRef is required.'],
              [c('anchorRef'), c('RefObject<HTMLElement>'), '–', 'The element that positions the overlay. For a detached anchor.'],
              [c('side'), c('OverlaySide'), c('outside-bottom'), 'inside-top, inside-bottom, inside-left, inside-right, inside-center, outside-top, outside-bottom, outside-left or outside-right.'],
              [c('align'), c("'start' | 'center' | 'end'"), c('start'), 'How it lines up with the anchor along the side.'],
              [c('anchorOffset'), c('number'), c('0.25'), 'The distance to the anchor, in rem.'],
              [c('alignmentOffset'), c('number'), c('0'), 'A push inward from the aligned edge, in rem.'],
              [c('role'), c("'dialog' | 'menu' | 'listbox' | 'region'"), c('dialog'), 'The role of the overlay.'],
              [c('aria-label'), c('string'), '–', 'The name of the overlay. Required, unless aria-labelledby gives one.'],
              [c('aria-labelledby'), c('string'), '–', 'The id of a visible title.'],
              [c('width'), c("'auto' | 'small' | 'medium' | 'large' | 'xlarge'"), c('auto'), 'small 20rem, medium 30rem, large 40rem, xlarge 60rem.'],
              [c('height'), c("'auto' | 'small' | 'medium' | 'large' | 'xlarge'"), c('auto'), 'small 16rem, medium 20rem, large 27rem, xlarge 37.5rem.'],
              [c('className'), c('string'), '–', 'A class on the overlay.'],
              [c('children'), c('ReactNode'), 'Required', 'The content.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="anchor-props" title="AnchorProps">
          <p>What {c('renderAnchor')} gives you to spread on the anchor.</p>
          <DocsTable
            columns={['Name', 'Description']}
            rows={[
              [c('ref'), 'Lets the overlay measure the anchor.'],
              [c('id'), 'A unique id.'],
              [c('aria-haspopup'), c('dialog') ],
              [c('aria-expanded'), 'The same as open.'],
              [c('aria-controls'), 'The id of the overlay, while it is open.'],
              [c('onClick'), 'Opens and closes.'],
              [c('onKeyDown'), 'Arrow Down opens.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="not-built" title="Not in Breu yet">
        <p>
          The Primer component also takes {c('overlayProps')}, {c('focusTrapSettings')}, {c('focusZoneSettings')},
          {' '}{c('anchorId')}, {c('pinPosition')}, {c('preventOverflow')}, {c('variant')} (to go fullscreen on a narrow
          screen), {c('displayCloseButton')} and {c('closeButtonProps')}. Breu has none of these. The focus is trapped, but the
          arrow keys do not move between the items: for a list of actions, use the {c('ActionMenu')}.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
