import { useRef, useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Dialog } from '../../../components/molecules/Dialog/Dialog.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

/** Um diálogo de verdade, para ver o fundo, o título e o rodapé de que a página fala. */
function AnatomyDemo() {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  return (
    <>
      <Button ref={trigger} onClick={() => setOpen(true)}>Open a dialog to see the parts</Button>
      {open && (
        <Dialog width="small" returnFocusRef={trigger} onClose={() => setOpen(false)}>
          <Dialog.Header>
            <Dialog.Title>Move job</Dialog.Title>
            <Dialog.Subtitle>Choose the stage it goes to</Dialog.Subtitle>
          </Dialog.Header>
          <Dialog.Body>The body holds the content. It scrolls when it is too tall.</Dialog.Body>
          <Dialog.Footer>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setOpen(false)}>Move job</Button>
          </Dialog.Footer>
        </Dialog>
      )}
    </>
  )
}

export function DialogGuidelinesPage() {
  return (
    <ComponentPage
      name="Dialog"
      slug="dialog"
      description="Dialog is a floating surface used to display transient content such as confirmation actions, selection options, and more"
      status="Experimental"
      source="src/components/molecules/Dialog"
      storybookId="molecules-dialog"
    >
      <p>
        Dialogs can show more content when it is needed. They create a new mode, and can make a single task faster.
      </p>

      <DocsSection id="anatomy" title="Anatomy">
        <AnatomyDemo />
        <DocsTable
          columns={['Part', 'Description']}
          rows={[
            ['Header', 'The title, an optional subtitle, and the close button. The title is required. The close button is required, and never hidden.'],
            ['Body', 'The content. It scrolls up and down when it is taller than the dialog.'],
            ['Footer', 'The actions: confirm, cancel, or a link. The main action is at the right, and the secondary ones to its left. A line separates it from the body.'],
            ['Backdrop', 'The dark layer over the page. By default, a click on it closes the dialog.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="spacing" title="Spacing">
        <p>
          The edges are free of text and heavy visuals. The content of the header, the body and the footer is inside a safe
          area of 1.5rem ({c('--overlay-padding')}). The close button sits at the top right of the header.
        </p>
      </DocsSection>

      <DocsSection id="usage" title="Usage">
        <DocsSubsection id="simple" title="Keep the content simple">
          <p>
            One context and one column. Do not build a whole page inside a dialog. If the feature needs navigation at the
            side, it is a page.
          </p>
        </DocsSubsection>

        <DocsSubsection id="backdrop" title="The backdrop">
          <p>
            By default, a click on the backdrop closes the dialog. When the dialog has a form with something that may be
            lost, turn it off with {c('closeOnBackdropClick={false}')}. The person closes it on purpose, with Cancel or with
            the X.
          </p>
        </DocsSubsection>

        <DocsSubsection id="nested" title="Nested dialogs">
          <p>
            Up to two dialogs, one over the other, is acceptable if the focus is right: closing the second brings focus back to
            what opened it, inside the first. Esc and a click on the backdrop close only the one on top. Avoid more than that.
          </p>
        </DocsSubsection>

        <DocsSubsection id="deep-link" title="Deep links">
          <p>
            Think about whether the dialog should have its own URL. Opening a dialog from the address is disorienting: the page
            is dark and the person does not know why. Prefer content in the page, or a page of its own.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="placement" title="Placement">
        <DocsSubsection id="regular" title="Regular screens">
          <ul>
            <li><b>Centered.</b> The default. It dims the window, and keeps 1rem from its edges at any size.</li>
            <li>
              <b>Side sheets.</b> They slide from the left or the right, fixed to the top and the bottom. The left is
              reserved for the navigation of the whole product. The right is for global actions, or a quick preview. They are
              still dialogs: the page behind is not interactive. Do not use them for forms that create or edit, or for flows
              heavy with information. That is a page.
            </li>
          </ul>
        </DocsSubsection>
        <DocsSubsection id="narrow" title="Narrow screens">
          <ul>
            <li>
              <b>Bottom sheet.</b> It sits at the bottom and takes all the width, for reachability. A tap on the backdrop
              closes it. Good for secondary actions in the context of the page.
            </li>
            <li>
              <b>Fullscreen.</b> For content that needs all the room, or that works as a new page. A dialog with one or more
              fields should always be fullscreen on a narrow screen.
            </li>
          </ul>
          <p>
            Set it with {c('position={{ narrow: \'fullscreen\', regular: \'center\' }}')}.
          </p>
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
