import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function PasswordInputAccessibilityPage() {
  return (
    <ComponentPage
      name="PasswordInput"
      slug="passwordinput"
      description="PasswordInput is a password field with a button that shows or hides what was typed"
      status="Ready"
      source="src/components/molecules/PasswordInput"
      storybookId="molecules-passwordinput"
    >
      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>The field is a real {c('input')}. Hidden, it is {c('type="password"')}; shown, {c('type="text"')}. What was typed is kept.</li>
          <li>The show button is a real {c('button')}, named “Show password”. The name does not change: assistive technology announces the state through {c('aria-pressed')}, as “pressed” or “not pressed”.</li>
          <li>The lock and the eye are decoration, and hidden from assistive technology.</li>
          <li>The button has a visible focus ring.</li>
          <li>The Caps Lock warning is a hidden {c('role="status"')}, so assistive technology announces it politely when it appears. The visible message is not read a second time.</li>
          <li>A disabled field disables the button too, and the field reads that from the {c('FormControl')}.</li>
          <li>The label, the caption and the message are linked to the field by the {c('FormControl')}.</li>
        </ul>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li><b>Give the field a name.</b> Use a {c('FormControl.Label')}. Without one, set {c('aria-label')}.</li>
          <li><b>Set {c('autoComplete')}.</b> {c('current-password')} or {c('new-password')} lets browsers and password managers help, which is also an accessibility gain for people who struggle to type.</li>
          <li><b>Do not block paste</b> or {c('autoComplete')}.</li>
          <li><b>Explain errors in text,</b> with a {c('FormControl.Validation')}. The red border alone is not enough.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Description']}
          rows={[
            ['Tab', 'Moves focus to the field, then to the show button.'],
            ['Enter, Space', 'On the show button, shows or hides the password. The focus stays on the button.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>The field is announced with its label, and as a password field while hidden.</li>
          <li>The button is announced as “Show password”, with its state, and the state changes when it is activated.</li>
          <li>With Caps Lock on, typing in the hidden field announces “Caps Lock is on”. Turning Caps Lock off, or showing the password, stops the warning.</li>
          <li>Typed text is kept when the password is shown and hidden again.</li>
          <li>With the keyboard alone, it is possible to type, show the password and move on.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
