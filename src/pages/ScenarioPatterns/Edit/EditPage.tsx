import { Pencil } from 'lucide-react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { IconButton } from '../../../components/atoms/IconButton/IconButton.tsx'
import { TextInput } from '../../../components/atoms/TextInput/TextInput.tsx'
import { DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ScenarioPage, Sample } from '../scenario.tsx'
import { c } from '../scenarios.tsx'

export function EditPage() {
  return (
    <ScenarioPage
      title="Edit"
      description="Change a thing that already exists"
      intro={<p>Editing goes from fixing a typo in a note to reworking many fields in the settings.</p>}
      where={[
        'Rename a category or an account.',
        'Change the amount or the date of a transaction.',
        'Update profile details.',
        'Edit the notes of a transaction.',
      ]}
      patterns={{
        forms: 'Lay out the fields, validate and show errors.',
        saving: 'Choose between saving by button or as the person types.',
      }}
      guidelines={[
        <>Wrap each field in a {c('FormControl')}. Use a dialog when the edit needs full attention, and a page for many sections.</>,
        <>Use a {c('Button')} with the {c('Pencil')} icon to start an edit, with a name that says what it edits.</>,
        <>The save button says the action, like “Update note”, shows the loading state, and sits next to the field when the edit is in place.</>,
        <>Validate on submit, tie each error to its field and move focus to the first one.</>,
        <>Move focus into the editor when it opens, and back to the trigger when it closes.</>,
        <>Warn before leaving with unsaved changes. See the Saving pattern.</>,
      ]}
    >
      <DocsSubsection id="match-surface" title="Match the surface to the scope of the edit">
        <p>A single value is edited in place. A few related values go in a dialog. Many sections need a page.</p>
      </DocsSubsection>

      <DocsSubsection id="next-to-it" title="Put the edit next to what it changes">
        <p>
          Show the trigger only to people who can edit. Keep it reachable with the keyboard, not only on hover. Keep one
          editor open at a time.
        </p>
        <DoDont
          do="Edit in place, with the buttons right under the field."
          dont="Put the save button far from the field it saves."
          doSample={
            <Sample column>
              <TextInput aria-label="Category name" defaultValue="Groceries" />
              <div className="scenario-actions">
                <Button variant="primary" size="sm">Save</Button>
                <Button variant="secondary" size="sm">Cancel</Button>
              </div>
            </Sample>
          }
          dontSample={<IconButton variant="ghost" icon={Pencil} aria-label="Edit" />}
        />
      </DocsSubsection>

      <DocsSubsection id="name-it" title="Name what is being saved">
        <DoDont
          do="Say what is saved."
          dont="Use “Done”, “OK” or “Submit”."
          doSample={<Button variant="primary">Update note</Button>}
          dontSample={<Button variant="primary">Done</Button>}
        />
      </DocsSubsection>

      <DocsSubsection id="explicit-save" title="Default to explicit save">
        <p>
          Save on Enter only in a single-line field. Keep the save button enabled. Do not auto-save text fields or radios.
          Apply at once only for a single, obvious switch.
        </p>
      </DocsSubsection>

      <DocsSubsection id="cancel" title="Let people cancel an edit">
        <p>
          Show a cancel button and accept Escape. Cancelling brings back the previous value. Ask before throwing away a lot
          of work.
        </p>
      </DocsSubsection>

      <DocsSubsection id="saved" title="Make it clear when changes are saved">
        <p>
          Show the updated content. Add a separate message only when the result is not visible.
        </p>
      </DocsSubsection>

      <DocsSubsection id="protect-work" title="Protect the work when a save fails">
        <p>
          Keep the editor open and the fields filled. For long text, keep a local draft. When someone else changed the same
          thing, show the conflict instead of overwriting it.
        </p>
      </DocsSubsection>
    </ScenarioPage>
  )
}
