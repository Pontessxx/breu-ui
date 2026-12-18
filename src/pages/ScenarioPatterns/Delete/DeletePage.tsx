import { Trash2, Undo2 } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { IconButton } from '../../../components/atoms/IconButton/IconButton.tsx'
import { DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { Toast } from '../../../components/molecules/Toast/Toast.tsx'
import { useToast } from '../../../components/molecules/Toast/useToast.ts'
import { ScenarioPage, Sample } from '../scenario.tsx'
import { c } from '../scenarios.tsx'

function UndoDemo() {
  const toast = useToast()
  const [deleted, setDeleted] = useState(false)
  const remove = () => {
    setDeleted(true)
    toast.show(
      <Toast variant="success">
        <Toast.Title>Transaction deleted</Toast.Title>
        <Toast.Action leadingVisual={Undo2} onClick={() => setDeleted(false)}>
          Undo
        </Toast.Action>
      </Toast>,
    )
  }
  return (
    <Button variant="secondary" onClick={remove} disabled={deleted}>
      {deleted ? 'Transaction deleted' : 'Delete transaction'}
    </Button>
  )
}

export function DeletePage() {
  return (
    <ScenarioPage
      title="Delete"
      description="Remove a thing for good, or take it out of something"
      intro={
        <p>
          Deleting goes from what cannot be undone, like closing an account, to routine removal, like taking a tag off a
          transaction. The friction should match the damage a mistake would do.
        </p>
      }
      where={[
        'Delete a transaction.',
        'Close an account.',
        'Remove a category from a budget.',
        'Remove a tag from a transaction.',
      ]}
      patterns={{
        'errors-and-degraded-states': 'Keep the dialog open and say what failed.',
        'notification-messaging': 'Announce the result and offer undo with a toast.',
        loading: 'Show progress when the delete is slow.',
      }}
      guidelines={[
        <>Use a confirmation dialog for most deletes. It should take focus and use {c('role="alertdialog"')}.</>,
        <>Use a {c('Button')} in the {c('danger')} variant, with a clear label. In a menu, use the {c('Trash2')} icon.</>,
        <>Show the loading state when the delete is slow.</>,
        <>After deleting the main item of a page, go to the page above it. After deleting one item of a list, move focus to the next one.</>,
        <>Do not show a success message by default, but announce the result. Offer undo with a {c('Toast')} when you can.</>,
        <>If it fails, keep the dialog open and show a {c('Banner')} in the critical state.</>,
      ]}
    >
      <DocsSubsection id="match-friction" title="Match the friction to the cost of a mistake">
        <ul>
          <li>High impact, like closing an account: a separate danger zone and a confirmation.</li>
          <li>Low impact, like a tag: inline, or in a menu, without confirmation.</li>
          <li>Ask to type the name only when the delete is wide and cannot be undone.</li>
        </ul>
        <DoDont
          do="Remove a tag in one click, with undo."
          dont="Ask for confirmation for something small that can be undone."
          doSample={<IconButton variant="ghost" size="sm" icon={Trash2} aria-label="Remove tag Groceries" />}
        />
      </DocsSubsection>

      <DocsSubsection id="prefer-undo" title="Prefer undo over confirmation">
        <p>
          A confirmation interrupts every time, and people learn to click through it. Undo only costs when it is needed.
          When it makes sense, offer a reversible option, like “Archive”, next to the permanent “Delete”.
        </p>
        <Sample>
          <UndoDemo />
        </Sample>
      </DocsSubsection>

      <DocsSubsection id="consequences" title="Make the consequences clear before committing">
        <p>
          Name what will be affected and say whether it is permanent. Label the button with the action, not “Yes”, “OK” or
          “Confirm”. Use “Remove” when the thing still exists elsewhere, and “Delete” when it is destroyed.
        </p>
        <DoDont
          do="Name the action and the thing."
          dont="Use a label that does not say what happens."
          doSample={
            <Sample>
              <Button variant="secondary">Cancel</Button>
              <Button variant="danger">Delete account</Button>
            </Sample>
          }
          dontSample={
            <Sample>
              <Button variant="secondary">No</Button>
              <Button variant="danger">Yes</Button>
            </Sample>
          }
        />
      </DocsSubsection>
    </ScenarioPage>
  )
}
