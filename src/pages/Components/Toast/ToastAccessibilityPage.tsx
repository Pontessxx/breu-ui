import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function ToastAccessibilityPage() {
  return (
    <ComponentPage
      name="Toast"
      slug="toast"
      description="A toast is a brief message that floats in a corner of the screen to confirm something that happened"
      status="Experimental"
      source="src/components/molecules/Toast"
      storybookId="molecules-toast"
    >
      <p>
        Messages that leave on their own are a known accessibility problem. This component reduces it, but does not remove
        it: prefer a message that stays when you can.
      </p>

      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>The title and the description are announced, and {c('critical')} interrupts.</li>
          <li>Focus does not move when a toast appears.</li>
          <li>Errors and tasks in progress do not close on their own.</li>
          <li>The stack opens, and the time stops, on hover and on focus. The time also stops in a hidden tab.</li>
          <li>Reduced motion turns off the movement and the time line.</li>
          <li>It stays usable while a dialog is open.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <ul>
          <li>{c('F8')} moves focus to the notifications.</li>
          <li>{c('Tab')} goes through the buttons.</li>
          <li>{c('Escape')} closes the focused toast, and focus goes back.</li>
          <li>A toast with an action has no × button: it closes after 8 seconds, with Escape or by dragging.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Offer the action somewhere else</b> on the screen too.</li>
          <li><b>Do not put the only copy</b> of important information in a toast.</li>
          <li><b>Give people enough time:</b> raise {c('duration')} for longer texts.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>
          The component has not been tested with NVDA, JAWS or VoiceOver, including the announcements while a dialog is open.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
