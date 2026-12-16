import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function DialogAccessibilityPage() {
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
        A modal dialog must be announced as a dialog. It has a title that describes it, and the title is visible. When it
        opens, focus goes inside and stays there, and the page behind is hidden from screen readers. There is a visible way
        to close it. When it closes, focus goes back to what opened it.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>It has {c('role="dialog"')} (or {c('alertdialog')}) and {c('aria-modal="true"')}.</li>
          <li>The {c('Dialog.Title')} is a heading, and names the dialog with {c('aria-labelledby')}. Without a title, use {c('aria-label')}.</li>
          <li>The {c('Dialog.Subtitle')} describes it with {c('aria-describedby')}. In an alertdialog without a subtitle, the body does.</li>
          <li>The header has a close button named “Close”, which is always there and gets focus first.</li>
          <li>Focus is trapped: Tab and Shift+Tab go around inside, and focus sent outside is brought back.</li>
          <li>The page behind is {c('inert')}: it has no focus, no clicks and is not read. Its scroll is locked, without the page jumping when the scroll bar goes away.</li>
          <li>When it closes, focus goes back to {c('returnFocusRef')}, or to the element that had it before.</li>
          <li>A body that scrolls gets a name and enters the tab order, so the keyboard can scroll it.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Description']}
          rows={[
            ['Tab', 'Goes to the next control inside the dialog. After the last one, to the first.'],
            ['Shift+Tab', 'Goes to the previous control. Before the first, to the last.'],
            ['Esc', 'Closes the dialog. Only the one on top, when there are two.'],
            ['Enter or Space', 'Activates the focused control.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="focus" title="Focus">
        <ul>
          <li><b>On open,</b> focus goes to the first control that Tab reaches, which is the close button. Change it with {c('initialFocusRef')}.</li>
          <li><b>On close,</b> it goes back to the element that opened the dialog.</li>
          <li>
            <b>If that element is gone,</b> or the dialog was not opened by a person (a timer, for example), you have to set
            {' '}{c('returnFocusRef')} to a place that makes sense.
          </li>
          <li>
            <b>Live regions</b> that announce changes must be inside the dialog while it is open. Outside it, the page is
            inert and some screen readers do not read them.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li><b>Give it a descriptive title.</b> The title says what the dialog is. It has to be visible.</li>
          <li><b>Keep the close button.</b> It is always in the header and cannot be hidden.</li>
          <li><b>Do not close it only with the backdrop.</b> A click is not available to a keyboard. There is always an X or a Cancel.</li>
          <li><b>Handle the return of focus</b> when the trigger is gone.</li>
          <li><b>Content that is a form of several fields</b> should be fullscreen on a narrow screen.</li>
        </ul>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>The role is {c('dialog')} or {c('alertdialog')}, with {c('aria-modal="true"')}.</li>
          <li>The title is a heading, and {c('aria-labelledby')} points to it.</li>
          <li>On open, focus is inside the dialog.</li>
          <li>Tab and Shift+Tab do not go to the page behind.</li>
          <li>Esc closes it, and focus goes back to the element that was focused when it opened.</li>
          <li>The page behind does not scroll.</li>
        </ul>
        <p>These behaviors were not tested with a screen reader yet.</p>
      </DocsSection>
    </ComponentPage>
  )
}
