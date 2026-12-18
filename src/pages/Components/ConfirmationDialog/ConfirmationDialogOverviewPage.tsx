import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { ConfirmationDialog, type ConfirmationDialogProps } from '../../../components/molecules/ConfirmationDialog/ConfirmationDialog.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { useConfirm } from '../../../components/molecules/ConfirmationDialog/useConfirm.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const REACT = "import { useState } from 'react'"
const IMPORT = "import { ConfirmationDialog } from './components/molecules/ConfirmationDialog/ConfirmationDialog.tsx'"
const HOOK = "import { useConfirm } from './components/molecules/ConfirmationDialog/useConfirm.tsx'"
const BUTTON = "import { Button } from './components/atoms/Button/Button.tsx'"

function Demo({ danger = false, ...props }: { danger?: boolean } & Partial<ConfirmationDialogProps>) {
  const [open, setOpen] = useState(false)
  const [last, setLast] = useState('')
  return (
    <div style={{ display: 'grid', gap: '0.5rem', justifyItems: 'start' }}>
      <Button variant={danger ? 'danger' : 'secondary'} onClick={() => setOpen(true)}>{danger ? 'Delete job' : 'Archive job'}</Button>
      {last && <span>It closed with: {last}</span>}
      {open && (
        <ConfirmationDialog
          title={danger ? 'Delete job?' : 'Archive job?'}
          confirmButtonContent={danger ? 'Delete job' : 'Archive job'}
          confirmButtonType={danger ? 'danger' : 'primary'}
          {...props}
          onClose={(gesture) => {
            setLast(gesture)
            setOpen(false)
          }}
        >
          {danger
            ? 'The Senior Frontend Engineer application and its interview history will be deleted. This can’t be undone.'
            : 'The Senior Frontend Engineer application leaves your board. You can restore it later.'}
        </ConfirmationDialog>
      )}
    </div>
  )
}

function HookDemo() {
  const confirm = useConfirm()
  const [state, setState] = useState('Editing')
  return (
    <div style={{ display: 'grid', gap: '0.5rem', justifyItems: 'start' }}>
      <Button
        onClick={async () => {
          const ok = await confirm({
            title: 'Discard changes?',
            content: 'You have unsaved changes. They will be lost.',
            confirmButtonContent: 'Discard changes',
            confirmButtonType: 'danger',
          })
          setState(ok ? 'Discarded' : 'Still editing')
        }}
      >
        Close editor
      </Button>
      <span>State: {state}</span>
    </div>
  )
}

export function ConfirmationDialogOverviewPage() {
  return (
    <ComponentPage
      name="ConfirmationDialog"
      slug="confirmationdialog"
      description="ConfirmationDialog asks users to confirm or cancel important or destructive actions"
      status="Experimental"
      source="src/components/molecules/ConfirmationDialog"
      storybookId="molecules-confirmationdialog"
    >
      <p>
        ConfirmationDialog asks people to confirm or cancel an action that matters, usually one that is destructive or cannot
        be undone. It is a {c('Dialog')} with a title, a text and two buttons.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Render it to open it. {c('onClose')} gets the gesture: only {c('confirm')} is a yes. Cancel, the X, Esc and a click
            on the backdrop are all a no, and the gesture tells them apart.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, BUTTON]}
            name="DefaultConfirmationDialog"
            setup="const [open, setOpen] = useState(false)"
            code={`<Button onClick={() => setOpen(true)}>Archive job</Button>
{open && (
  <ConfirmationDialog
    title="Archive job?"
    confirmButtonContent="Archive job"
    onClose={(gesture) => {
      setOpen(false)
      if (gesture === 'confirm') archiveJob()
    }}
  >
    The Senior Frontend Engineer application leaves your board. You can restore it later.
  </ConfirmationDialog>
)}`}
          >
            <Demo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="danger" title="Danger">
          <p>
            For what deletes or cannot be undone, use {c('confirmButtonType="danger"')}. Focus then starts on Cancel, so a
            person who presses Enter without thinking does not delete anything.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, BUTTON]}
            name="DangerConfirmationDialog"
            setup="const [open, setOpen] = useState(false)"
            code={`<Button variant="danger" onClick={() => setOpen(true)}>Delete job</Button>
{open && (
  <ConfirmationDialog
    title="Delete job?"
    confirmButtonContent="Delete job"
    confirmButtonType="danger"
    onClose={(gesture) => {
      setOpen(false)
      if (gesture === 'confirm') deleteJob()
    }}
  >
    The Senior Frontend Engineer application and its interview history will be deleted.
    This can’t be undone.
  </ConfirmationDialog>
)}`}
          >
            <Demo danger />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="buttons" title="Custom button content">
          <p>
            {c('confirmButtonContent')} and {c('cancelButtonContent')} name what happens. A verb and its object, like “Publish
            now” and “Keep as draft”, is better than “Yes” and “No”.
          </p>
          <CodeExample
            imports={[REACT, IMPORT, BUTTON]}
            name="ConfirmationDialogWithButtons"
            setup="const [open, setOpen] = useState(false)"
            code={`<Button onClick={() => setOpen(true)}>Publish</Button>
{open && (
  <ConfirmationDialog
    title="Publish draft?"
    confirmButtonContent="Publish now"
    cancelButtonContent="Keep as draft"
    onClose={() => setOpen(false)}
  >
    Everyone who follows this page will be notified.
  </ConfirmationDialog>
)}`}
          >
            <Demo title="Publish draft?" confirmButtonContent="Publish now" cancelButtonContent="Keep as draft" />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="sizes" title="Sizes">
          <p>
            {c('width')} takes {c('sm')} (20rem), {c('md')} (30rem, the default), {c('lg')} (40rem) and
            {' '}{c('xl')} (60rem). Use {c('sm')} for a short question, and {c('lg')} for a detailed explanation.
          </p>
        </DocsSubsection>

        <DocsSubsection id="use-confirm" title="useConfirm">
          <p>
            The {c('useConfirm')} hook asks and waits: it returns a function that opens the dialog, and answers with{' '}
            {c('true')} if the person confirmed, and {c('false')} if not. You do not keep an {c('open')} state, and the
            code reads in order. Focus goes back to what had it when you asked. See <Link inline to="/hooks/useConfirm">useConfirm</Link>.
          </p>
          <CodeExample
            imports={[REACT, HOOK, BUTTON]}
            name="ConfirmWithHook"
            setup={`const confirm = useConfirm()
const [state, setState] = useState('Editing')`}
            code={`<Button
  onClick={async () => {
    const ok = await confirm({
      title: 'Discard changes?',
      content: 'You have unsaved changes. They will be lost.',
      confirmButtonContent: 'Discard changes',
      confirmButtonType: 'danger',
    })
    setState(ok ? 'Discarded' : 'Still editing')
  }}
>
  Close editor
</Button>`}
          >
            <HookDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="confirmationdialog-props" title="ConfirmationDialog">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('title'), c('ReactNode'), 'Required', 'A short, specific question: “Delete account?”.'],
              [c('children'), c('ReactNode'), 'Required', 'The text of the dialog: what happens, and what is affected.'],
              [c('onClose'), c("(gesture: 'confirm' | 'cancel' | 'close-button' | 'escape' | 'backdrop') => void"), 'Required', 'Called when the dialog asks to close. Only confirm is a yes.'],
              [c('confirmButtonContent'), c('ReactNode'), c('OK'), 'The text of the confirm button.'],
              [c('cancelButtonContent'), c('ReactNode'), c('Cancel'), 'The text of the cancel button.'],
              [c('confirmButtonType'), c("'primary' | 'danger' | 'normal'"), c('primary'), 'The style of the confirm button. Normal is the secondary button.'],
              [c('overrideButtonFocus'), c("'confirm' | 'cancel'"), '–', 'Who has focus at the start. The default is confirm, or cancel with danger. Rarely change it.'],
              [c('width'), c("'sm' | 'md' | 'lg' | 'xl'"), c('md'), 'The width.'],
              [c('height'), c("'auto' | 'sm' | 'lg'"), c('auto'), 'The height.'],
              [c('className'), c('string'), '–', 'A class on the dialog.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="useconfirm-props" title="useConfirm">
          <p>{c('const confirm = useConfirm()')} returns a function that takes these options and returns a {c('Promise<boolean>')}.</p>
          <DocsTable
            columns={['Option', 'Type', 'Description']}
            rows={[
              [c('title'), c('ReactNode'), 'Required. The question.'],
              [c('content'), c('ReactNode'), 'Required. The text of the dialog.'],
              [c('confirmButtonContent'), c('ReactNode'), 'The text of the confirm button.'],
              [c('cancelButtonContent'), c('ReactNode'), 'The text of the cancel button.'],
              [c('confirmButtonType'), c("'primary' | 'danger' | 'normal'"), 'The style of the confirm button.'],
              [c('overrideButtonFocus'), c("'confirm' | 'cancel'"), 'Who has focus at the start.'],
              [c('width'), c('string'), 'The width.'],
              [c('height'), c('string'), 'The height.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="not-built" title="Not in Breu yet">
        <p>
          Primer’s default for {c('confirmButtonType')} is {c('normal')}. In Breu it is {c('primary')}, because in a dialog that
          asks one thing, the confirm is the main action. {c('useConfirm')} in Primer is documented without its options table,
          so the options here are the ones that its examples use, not a copy of the original.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
