import { Plus } from 'lucide-react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { TextInput } from '../../../components/atoms/TextInput/TextInput.tsx'
import { DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { FormControl } from '../../../components/molecules/FormControl/FormControl.tsx'
import { ScenarioPage, Sample } from '../scenario.tsx'
import { c } from '../scenarios.tsx'

export function CreatePage() {
  return (
    <ScenarioPage
      title="Create"
      description="Create a new thing, from a single click to a form with many fields"
      intro={
        <p>
          Creating goes from one click, like adding a category, to a long form, like opening a new account. The decision is
          always the same: how much to ask before the thing exists, and how to protect the effort if the person leaves or
          the save fails.
        </p>
      }
      where={[
        'Add a transaction or an expense.',
        'Create a budget or a category.',
        'Add a recurring bill.',
        'Create a saved report.',
      ]}
      patterns={{
        forms: 'Lay out the fields, validate and show errors.',
        saving: 'Say that the new item was saved and where it went.',
      }}
      guidelines={[
        <>Match the surface to the task: an inline row or a {c('TextInput')} for one value, a dialog for a few fields, a page for a large or multi-step form.</>,
        <>Use a {c('Button')} with the {c('Plus')} icon for a generic create, with a name that says what it creates, like “New budget”.</>,
        <>Wrap each field in a {c('FormControl')}. The submit button is primary, says the action, like “Create budget”, and stays enabled.</>,
        <>Show the loading state on the button while it saves. Follow the Saving and Loading patterns.</>,
        <>When the result is visible, do not add a success message. When it is not, confirm with a {c('Toast')} or an {c('InlineMessage')}.</>,
        <>On failure, keep everything the person typed. Use a {c('Banner')} in the critical state for errors that are not tied to a field.</>,
        <>Warn before closing a dialog that has changes.</>,
      ]}
    >
      <DocsSubsection id="match-surface" title="Match the surface to how much you ask">
        <p>Use the lightest surface that fits: inline, then a dialog, then a page.</p>
        <DoDont
          do="Add a category inline, with one field."
          dont="Open a full page to ask for a single name."
          doSample={
            <Sample>
              <TextInput aria-label="Category name" placeholder="Category name" controlSize="sm" />
              <Button size="sm" variant="primary">Add category</Button>
            </Sample>
          }
        />
      </DocsSubsection>

      <DocsSubsection id="defaults" title="Default what you can, ask for the rest">
        <ul>
          <li>When defaults are enough, create in one click.</li>
          <li>Fill in what you can guess, like today’s date or the last account used.</li>
          <li>Skip the form when nothing needs a decision.</li>
        </ul>
      </DocsSubsection>

      <DocsSubsection id="failures" title="Handle failures without losing the work">
        <p>
          Put field errors next to the fields and move focus to the first one. Keep every value. For a long form, keep a
          draft, so the person can come back.
        </p>
      </DocsSubsection>

      <DocsSubsection id="name-and-confirm" title="Name what is being created and confirm it">
        <DoDont
          do="Name the thing on the entry point and on the submit button."
          dont="Use a generic label that could be anything."
          doSample={
            <Sample column>
              <FormControl width="16rem">
                <FormControl.Label>Budget name</FormControl.Label>
                <TextInput defaultValue="Groceries" />
              </FormControl>
              <div className="scenario-actions">
                <Button variant="primary">Create budget</Button>
              </div>
            </Sample>
          }
          dontSample={<Button variant="primary">Submit</Button>}
        />
        <p>After creating, take the person to the new item, or show it where they already are.</p>
      </DocsSubsection>

      <DocsSubsection id="where-people-are" title="Put create actions where people already are">
        <p>
          Offer a local entry point next to the list, like “New transaction” above the transactions, and a global one when
          it is a frequent action. Hide the action from people who cannot create, instead of showing it disabled.
        </p>
        <DoDont
          do="Put the create button next to the list it adds to."
          dont="Show a disabled create button to someone without permission."
          doSample={<Button leadingVisual={Plus} variant="primary">New transaction</Button>}
          dontSample={<Button leadingVisual={Plus} variant="primary" disabled>New transaction</Button>}
        />
      </DocsSubsection>
    </ScenarioPage>
  )
}
