import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { ConfirmationDialog } from '../../../components/molecules/ConfirmationDialog/ConfirmationDialog.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

function Copy({ title, confirm, cancel = 'Cancel', body }: { title: string; confirm: string; cancel?: string; body: string }) {
  // A amostra mostra só o texto do diálogo, com os botões que ele teria.
  return (
    <div style={{ display: 'grid', gap: '0.5rem', width: '100%' }}>
      <strong>{title}</strong>
      <span style={{ color: 'var(--color-text-secondary)' }}>{body}</span>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <Button size="sm">{cancel}</Button>
        <Button size="sm" variant={confirm.startsWith('Delete') ? 'danger' : 'primary'}>{confirm}</Button>
      </div>
    </div>
  )
}

function SizeDemo({ width, title }: { width: 'small' | 'medium' | 'large'; title: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>{title}</Button>
      {open && (
        <ConfirmationDialog title="Delete repository?" confirmButtonContent="Delete repository" confirmButtonType="danger" width={width} onClose={() => setOpen(false)}>
          This deletes my-repo and all of its issues.
        </ConfirmationDialog>
      )}
    </>
  )
}

export function ConfirmationDialogGuidelinesPage() {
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
        A confirmation dialog protects people from an action they did not mean. It is a lighter way to prevent a mistake than
        a page of its own. It also stops the flow, so use it with care.
      </p>

      <DocsSection id="when" title="When to use it">
        <DocsTable
          columns={['Use it for', 'Examples']}
          rows={[
            ['Destructive actions', 'Deleting a file, a repository, an account or permanent data.'],
            ['Irreversible actions', 'Publishing, sending notifications, finishing a transaction.'],
            ['High impact', 'Actions that affect many people or the whole system.'],
            ['Possible loss of data', 'Discarding changes that were not saved, clearing a form.'],
          ]}
        />
        <p>Do not use it for:</p>
        <ul>
          <li>Low risk actions that are easy to undo. Let people undo them, with a Toast and an Undo.</li>
          <li>Actions that happen often. People get tired and press OK without reading.</li>
          <li>Complex decisions that need a lot of information. Use a page.</li>
          <li>Processes of several steps. Use a page or a wizard.</li>
        </ul>
      </DocsSection>

      <DocsSection id="content" title="Content">
        <DocsSubsection id="title" title="Title">
          <p>
            A clear and specific question that names the action. Up to about five words, in sentence case, ending with a
            question mark when it fits.
          </p>
          <DoDont
            do="“Delete repository?”, “Publish post?”, “Discard changes?”"
            dont="“Are you sure?”, “Confirm action”, “Delete?”"
            doSample={<Copy title="Delete repository?" confirm="Delete repository" body="This deletes my-repo and all of its issues." />}
            dontSample={<Copy title="Are you sure?" confirm="Yes" cancel="No" body="This action cannot be undone." />}
          />
        </DocsSubsection>

        <DocsSubsection id="body" title="Body">
          <p>
            Enough context to decide. Explain the consequences, above all if they cannot be undone, and name what is affected.
            A body that only says “This action cannot be undone.” does not help.
          </p>
        </DocsSubsection>

        <DocsSubsection id="buttons" title="Button labels">
          <p>
            An imperative verb that says what happens, in one to three words: “Delete repository”. If it deletes, it is the danger button, never the primary one. Not “Yes” and “No”: they
            make people read the question again to know what they are answering.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="sizes" title="Sizes">
        <ul>
          <li><b>Small.</b> A short confirmation, with a title in one line.</li>
          <li><b>Medium.</b> The default, for most cases.</li>
          <li><b>Large.</b> A detailed explanation.</li>
        </ul>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <SizeDemo width="small" title="Small" />
          <SizeDemo width="medium" title="Medium" />
          <SizeDemo width="large" title="Large" />
        </div>
      </DocsSection>

      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li>Use specific words that say what will happen.</li>
          <li>Say the consequences and the context.</li>
          <li>Use {c('danger')} for what destroys.</li>
          <li>Think about how often the action happens. If it is often, look for another way.</li>
          <li>Do not hide the consequences in small text.</li>
          <li>Test the whole flow, with the keyboard.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
