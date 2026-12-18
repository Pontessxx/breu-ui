import { useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { useConfirm } from '../../../components/molecules/ConfirmationDialog/useConfirm.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { c, hookLink, stack } from '../helpers.tsx'
import { HookPage } from '../hook.tsx'

const IMPORTS = [
  "import { Button } from './components/atoms/Button/Button.tsx'",
  "import { useConfirm } from './components/molecules/ConfirmationDialog/useConfirm.tsx'",
]

function ConfirmDemo() {
  const confirm = useConfirm()
  const [answer, setAnswer] = useState<string | null>(null)
  const ask = async () => {
    const ok = await confirm({
      title: 'Delete this transaction?',
      content: 'It will be removed from your history, and this cannot be undone.',
      confirmButtonContent: 'Delete',
      confirmButtonType: 'danger',
    })
    setAnswer(ok ? 'You chose Delete.' : 'You chose to keep it.')
  }
  return (
    <div style={stack}>
      <Button variant="danger" onClick={ask}>
        Delete transaction
      </Button>
      {answer && <span role="status">{answer}</span>}
    </div>
  )
}

export function UseConfirmPage() {
  return (
    <HookPage
      name="useConfirm"
      source="src/components/molecules/ConfirmationDialog/useConfirm.tsx"
      importFrom="./components/molecules/ConfirmationDialog/useConfirm.tsx"
      related={[
        <>
          <Link inline to="/components/confirmationdialog">ConfirmationDialog</Link>: the component behind the hook, for when
          you want to control it yourself.
        </>,
        <>
          <Link inline to="/scenario-patterns/delete">Delete</Link>: how much friction a delete deserves.
        </>,
        <>{hookLink('useToast')}: for a delete that can be undone, an undo toast asks less of the person.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Ask and wait">
          <p>
            Call the function it returns and {c('await')} the answer. The flow reads from top to bottom, with no state to
            keep for the open dialog.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="DeleteButton"
            setup="const confirm = useConfirm()"
            code={`<Button
  variant="danger"
  onClick={async () => {
    const ok = await confirm({
      title: 'Delete this transaction?',
      content: 'It will be removed from your history, and this cannot be undone.',
      confirmButtonContent: 'Delete',
      confirmButtonType: 'danger',
    })
    if (ok) remove()
  }}
>
  Delete transaction
</Button>`}
          >
            <ConfirmDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <p>
          {c('useConfirm()')} takes no argument and returns a function: {c('confirm(options)')}. It returns a promise of a
          boolean. It is {c('true')} if the person confirmed, and {c('false')} if they cancelled, closed the dialog or
          pressed Esc.
        </p>
        <DocsTable
          columns={['Option', 'Type', 'Default', 'Description']}
          rows={[
            [c('title'), c('string'), '–', 'The question. Say what will happen.'],
            [c('content'), c('ReactNode'), '–', 'The body of the dialog.'],
            [c('confirmButtonContent'), c('ReactNode'), c('Confirm'), 'The label of the confirm button. Name the action.'],
            [c('cancelButtonContent'), c('ReactNode'), c('Cancel'), 'The label of the cancel button.'],
            [c('confirmButtonType'), c("'primary' | 'danger' | 'normal'"), c('primary'), 'The look of the confirm button.'],
            [c('overrideButtonFocus'), c("'confirm' | 'cancel'"), '–', 'Which button gets focus. A danger button starts on Cancel.'],
            [c('width'), c('string'), '–', 'The width of the dialog.'],
            [c('height'), c('string'), '–', 'The height of the dialog.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>The dialog uses {c('role="alertdialog"')}, takes focus when it opens and gives it back to the button that asked.</li>
          <li>Label the confirm button with the action, like “Delete”, never “Yes” or “OK”.</li>
          <li>Ask only when a mistake is costly. For something small that can be undone, prefer an undo toast.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
