import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function ConfirmationDialogAccessibilityPage() {
  return (
    <ComponentPage
      name="ConfirmationDialog"
      slug="confirmationdialog"
      description="ConfirmationDialog asks users to confirm or cancel important or destructive actions"
      status="Experimental"
      source="src/components/molecules/ConfirmationDialog"
      storybookId="molecules-confirmationdialog"
    >
      <DocsSection id="built-in" title="Built-in accessibility">
        <p>Everything of the Dialog, and also:</p>
        <ul>
          <li>The role is {c('alertdialog')}: a modal dialog that needs an answer.</li>
          <li>The title names it, with {c('aria-labelledby')}. The text describes it, with {c('aria-describedby')}.</li>
          <li>{c('aria-modal="true"')}, and the page behind is inert.</li>
          <li>
            <b>Initial focus.</b> On the confirm button, or on Cancel when the type is {c('danger')}. This way, Enter does
            not confirm a destructive action.
          </li>
          <li>When it closes, focus goes back to the element that opened it.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Description']}
          rows={[
            ['Tab', 'Moves between the close button, Cancel and Confirm.'],
            ['Shift+Tab', 'Moves back.'],
            ['Enter or Space', 'Activates the focused button.'],
            ['Esc', 'Closes it. It is the same as Cancel, and onClose gets the gesture escape.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li><b>A clear title that names the action.</b> “Delete repository?”, not “Are you sure?”.</li>
          <li><b>Labels for the buttons that say the action.</b> Avoid OK, Yes and No when you can.</li>
          <li><b>Use {c('danger')}</b> for what destroys or cannot be undone.</li>
          <li><b>Put the context in the text.</b> “Delete 5 selected items?” and a text that says the files will be deleted for good.</li>
          <li><b>For serious consequences,</b> think about asking again, or about letting people undo.</li>
          <li><b>Be careful with {c('overrideButtonFocus')}.</b> Moving focus to Confirm in a destructive dialog lets a distracted Enter do damage.</li>
        </ul>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>The role is {c('alertdialog')}, with a name and a description.</li>
          <li>Focus starts on the right button: Cancel with danger, Confirm otherwise.</li>
          <li>Tab does not leave the dialog.</li>
          <li>Esc closes it and focus goes back to the button that opened it.</li>
          <li>With {c('useConfirm')}, the answer is {c('false')} for Esc, Cancel, the X and the backdrop, and {c('true')} only for Confirm.</li>
          <li>Test the whole flow with the keyboard alone, and with a screen reader.</li>
        </ul>
        <p>The test with a screen reader was not done yet.</p>
      </DocsSection>
    </ComponentPage>
  )
}
