import { useRef, useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { Dialog, type DialogProps } from '../../../components/molecules/Dialog/Dialog.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const REACT = "import { useRef, useState } from 'react'"
const IMPORT = "import { Dialog } from './components/molecules/Dialog/Dialog.tsx'"
const BUTTON = "import { Button } from './components/atoms/Button/Button.tsx'"
const STATE = `const [open, setOpen] = useState(false)
const trigger = useRef<HTMLButtonElement>(null)`

/** Abre um diálogo com os mesmos filhos dos exemplos de código. */
function Demo({ subtitle = false, footer = false, long = false, ...props }: { subtitle?: boolean; footer?: boolean; long?: boolean } & Partial<DialogProps>) {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  return (
    <>
      <Button ref={trigger} onClick={() => setOpen(true)}>Open dialog</Button>
      {open && (
        <Dialog {...props} returnFocusRef={trigger} onClose={() => setOpen(false)}>
          <Dialog.Header>
            <Dialog.Title>My dialog</Dialog.Title>
            {subtitle && <Dialog.Subtitle>This subtitle adds context</Dialog.Subtitle>}
          </Dialog.Header>
          <Dialog.Body>
            {long ? Array.from({ length: 12 }, (_, index) => <p key={index}>Paragraph {index + 1} of a long body.</p>) : <p>Some content.</p>}
          </Dialog.Body>
          {footer && (
            <Dialog.Footer>
              <Button onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => setOpen(false)}>Save changes</Button>
            </Dialog.Footer>
          )}
        </Dialog>
      )}
    </>
  )
}

const OPEN = `<Button ref={trigger} onClick={() => setOpen(true)}>Open dialog</Button>`

export function DialogOverviewPage() {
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
        Dialog is a surface that asks for all the attention. The rest of the page stays still, darker and inert until the
        dialog closes. Use it for transient content: a confirmation, a choice, a short task.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            A Dialog is made of parts: {c('Dialog.Header')} with a {c('Dialog.Title')}, a {c('Dialog.Body')} and, if there are
            actions, a {c('Dialog.Footer')}. The header always has the button that closes. Existing is being open: render it to
            open, and stop rendering it in {c('onClose')}. {c('returnFocusRef')} says where focus goes back to.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, BUTTON]}
            name="DefaultDialog"
            setup={STATE}
            code={`${OPEN}
{open && (
  <Dialog returnFocusRef={trigger} onClose={() => setOpen(false)}>
    <Dialog.Header>
      <Dialog.Title>My dialog</Dialog.Title>
    </Dialog.Header>
    <Dialog.Body>
      <p>Some content.</p>
    </Dialog.Body>
  </Dialog>
)}`}
          >
            <Demo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="subtitle" title="With a subtitle">
          <p>
            {c('Dialog.Subtitle')} adds a line of context under the title. It also describes the dialog to screen readers.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, BUTTON]}
            name="DialogWithSubtitle"
            setup={STATE}
            code={`${OPEN}
{open && (
  <Dialog returnFocusRef={trigger} onClose={() => setOpen(false)}>
    <Dialog.Header>
      <Dialog.Title>My dialog</Dialog.Title>
      <Dialog.Subtitle>This subtitle adds context</Dialog.Subtitle>
    </Dialog.Header>
    <Dialog.Body>
      <p>Some content.</p>
    </Dialog.Body>
  </Dialog>
)}`}
          >
            <Demo subtitle />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="footer" title="With a footer">
          <p>
            The buttons go inside the {c('Dialog.Footer')}, as normal buttons. The main action is at the right, and the
            secondary ones are to its left. There is only one primary button.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, BUTTON]}
            name="DialogWithFooter"
            setup={STATE}
            code={`${OPEN}
{open && (
  <Dialog returnFocusRef={trigger} onClose={() => setOpen(false)}>
    <Dialog.Header>
      <Dialog.Title>My dialog</Dialog.Title>
    </Dialog.Header>
    <Dialog.Body>
      <p>Some content.</p>
    </Dialog.Body>
    <Dialog.Footer>
      <Button onClick={() => setOpen(false)}>Cancel</Button>
      <Button variant="primary" onClick={() => setOpen(false)}>Save changes</Button>
    </Dialog.Footer>
  </Dialog>
)}`}
          >
            <Demo footer />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="scroll" title="Content that does not fit">
          <p>
            The height follows the content, up to the height of the window. After that, the body scrolls, and the header and
            the footer stay. A body that scrolls enters the tab order, so the keyboard can scroll it. {c('height')} fixes the
            height: {c('small')} is 27rem and {c('large')} is 37.5rem.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, BUTTON]}
            name="ScrollingDialog"
            setup={STATE}
            code={`${OPEN}
{open && (
  <Dialog height="small" returnFocusRef={trigger} onClose={() => setOpen(false)}>
    <Dialog.Header>
      <Dialog.Title>My dialog</Dialog.Title>
    </Dialog.Header>
    <Dialog.Body>
      {/* A long content. */}
    </Dialog.Body>
    <Dialog.Footer>
      <Button variant="primary" onClick={() => setOpen(false)}>Done</Button>
    </Dialog.Footer>
  </Dialog>
)}`}
          >
            <Demo footer long height="small" />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="side-sheet" title="Side sheet">
          <p>
            {c('position="right"')} (or {c('left')}) makes a panel that slides from the edge, from the top to the bottom of the
            window. It is still a dialog: the page behind is not interactive. Use it sparingly.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, BUTTON]}
            name="SideSheetDialog"
            setup={STATE}
            code={`${OPEN}
{open && (
  <Dialog position="right" returnFocusRef={trigger} onClose={() => setOpen(false)}>
    <Dialog.Header>
      <Dialog.Title>My dialog</Dialog.Title>
    </Dialog.Header>
    <Dialog.Body>
      <p>Some content.</p>
    </Dialog.Body>
  </Dialog>
)}`}
          >
            <Demo position="right" />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="responsive" title="Responsive position">
          <p>
            {c('position')} also takes an object, with one value for each size of screen. Below 40rem, this dialog is a bottom
            sheet. From 40rem up, it is centered. Resize the window to see it change.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, BUTTON]}
            name="ResponsiveDialog"
            setup={STATE}
            code={`${OPEN}
{open && (
  <Dialog
    position={{ narrow: 'bottom', regular: 'center' }}
    returnFocusRef={trigger}
    onClose={() => setOpen(false)}
  >
    <Dialog.Header>
      <Dialog.Title>My dialog</Dialog.Title>
    </Dialog.Header>
    <Dialog.Body>
      <p>Some content.</p>
    </Dialog.Body>
  </Dialog>
)}`}
          >
            <Demo position={{ narrow: 'bottom', regular: 'center' }} />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="sizes" title="Sizes">
          <p>
            Small is for very little content. Medium, the default, is for a form or a choice from a list. Large is for content
            that needs more width, like a comment box. Avoid extra large: if it needs that much room, it is a page.
          </p>
          <DocsTable
            columns={['Width', 'Size']}
            rows={[
              [c('small'), '20rem'],
              [c('medium'), '30rem. The default.'],
              [c('large'), '40rem'],
              [c('xlarge'), '60rem'],
              ['A CSS length', 'Any width, like ' + '36rem'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="dialog-props" title="Dialog">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('ReactNode'), 'Required', 'The Dialog.Header, Dialog.Body and Dialog.Footer.'],
              [c('onClose'), c("(gesture: 'close-button' | 'escape' | 'backdrop') => void"), 'Required', 'Called when someone asks to close it. The gesture says how.'],
              [c('width'), c("'small' | 'medium' | 'large' | 'xlarge' | string"), c('medium'), 'The width. A CSS length is accepted too.'],
              [c('height'), c("'auto' | 'small' | 'large'"), c('auto'), 'Auto follows the content. Small is 27rem, large is 37.5rem.'],
              [c('position'), c("'center' | 'left' | 'right' | 'bottom' | 'fullscreen' | { narrow?, regular? }"), c('center'), 'Where it shows. An object sets one for each size of screen.'],
              [c('align'), c("'top' | 'center' | 'bottom'"), c('center'), 'Vertical alignment. Only with position center.'],
              [c('role'), c("'dialog' | 'alertdialog'"), c('dialog'), 'Alertdialog is for what needs an answer, like a confirmation.'],
              [c('closeOnBackdropClick'), c('boolean'), c('true'), 'A click on the dark background closes it. Turn off when a form has something to save.'],
              [c('initialFocusRef'), c('RefObject<HTMLElement>'), '–', 'Who gets focus when it opens. The default is the close button.'],
              [c('returnFocusRef'), c('RefObject<HTMLElement>'), '–', 'Who gets focus when it closes. The default is whoever had it before.'],
              [c('aria-label'), c('string'), '–', 'A name, when there is no Dialog.Title.'],
              [c('className'), c('string'), '–', 'A class on the dialog.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="part-props" title="Parts">
          <DocsTable
            columns={['Part', 'Description']}
            rows={[
              [c('Dialog.Header'), 'The top. It holds the title and the subtitle, and has the button that closes, which is always there.'],
              [c('Dialog.Title'), 'The name of the dialog. An h2 by default, and as takes h1, h2 or h3. Required, or give aria-label.'],
              [c('Dialog.Subtitle'), 'A line of context under the title. It describes the dialog to screen readers.'],
              [c('Dialog.Body'), 'The content. It scrolls when it does not fit.'],
              [c('Dialog.Footer'), 'The buttons, with a line above. The main action is at the right.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="not-built" title="Not in Breu yet">
        <p>
          The Primer component takes its title, subtitle and buttons as props: {c('title')}, {c('subtitle')} and
          {' '}{c('footerButtons')}, a list of objects. Breu composes them with the parts above instead, like the other
          components. Primer also has {c('renderHeader')}, {c('renderBody')} and {c('renderFooter')}, which Primer itself warns
          may break its principles, and {c('style')}. Breu has none of these.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
