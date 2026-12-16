import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function PopoverAccessibilityPage() {
  return (
    <ComponentPage
      name="Popover"
      slug="popover"
      description="Popover is used to bring attention to specific user interface elements"
      status="Experimental"
      source="src/components/molecules/Popover"
      storybookId="molecules-popover"
    >
      <p>
        Popover is a visual container with a caret that points at an element. <b>It does not handle roles, focus,
        dismissing with the keyboard or announcements by itself.</b> This is different from the Dialog: it does not dim the
        page, and it does not trap focus. All of that is up to you.
      </p>

      <DocsSection id="expectations" title="What it has to do">
        <ul>
          <li>It works with the keyboard alone.</li>
          <li>When it opens, focus goes in. To the first control, or, if there is none, to a container inside it with {c('tabindex="-1"')}.</li>
          <li>When it closes, focus goes back to the element that opened it.</li>
          <li>It closes with Esc, with a visible control and with a click outside.</li>
          <li>It comes after the related element in the DOM, so a screen reader reads the content in the right order.</li>
        </ul>
      </DocsSection>

      <DocsSection id="built-in" title="Built-in accessibility">
        <p>
          Very little. {c('Popover.Content')} listens to Esc and to clicks outside, and calls {c('onEscape')} and
          {' '}{c('onClickOutside')}: the click is a mouse feature, and Esc is the keyboard one. It does not close
          by itself. It does not set a role, does not move focus, and does not hide the page from assistive technology.
        </p>
        <p>The caret is decoration. It has no content and is not read.</p>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Choose a role that fits the content.</b> {c('role="complementary"')} for information that is on the side of the
            content around it. {c('role="dialog"')} for a form or a task with controls, with an {c('aria-label')}.
            {' '}{c('role="status"')} to announce a change of state. No role, if the context already shows the structure.
          </li>
          <li><b>Move focus in on open and back on close.</b> The component does not.</li>
          <li><b>Handle Esc.</b> Pass {c('onEscape')} and close it. A click outside is not enough: it is only for the mouse.</li>
          <li><b>Give a visible way to dismiss it,</b> when it only informs: “Got it”, or a close button.</li>
          <li><b>Put it after the element</b> that it is about, in the DOM.</li>
        </ul>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>The popover is after its related element in the DOM, and the controls are in a logical order after the trigger.</li>
          <li>It has a role that fits the content, or none.</li>
          <li>Focus goes in on open and goes back to the trigger on close.</li>
          <li>Esc closes it, and so does a click outside.</li>
          <li>When it only informs, there is a visible control to dismiss it.</li>
        </ul>
        <p>This was not tested with a screen reader yet.</p>
      </DocsSection>
    </ComponentPage>
  )
}
