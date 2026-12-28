import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { FormControl } from '../../../components/molecules/FormControl/FormControl.tsx'
import { PasswordInput } from '../../../components/molecules/PasswordInput/PasswordInput.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function PasswordInputGuidelinesPage() {
  return (
    <ComponentPage
      name="PasswordInput"
      slug="passwordinput"
      description="PasswordInput is a password field with a button that shows or hides what was typed"
      status="Ready"
      source="src/components/molecules/PasswordInput"
      storybookId="molecules-passwordinput"
    >
      <DocsSection id="anatomy" title="Anatomy">
        <DocsTable
          columns={['Part', 'Description']}
          rows={[
            ['Lock icon', 'Tells what the field is for. Decorative, and it can be replaced.'],
            ['Input', 'Where people type. The text is hidden until people ask to see it.'],
            ['Show button', 'An icon button at the end of the field. It shows or hides the text, and keeps what was typed.'],
            ['Caps Lock warning', 'A short message under the field while Caps Lock is on and the password is hidden.'],
            ['Label', 'The name of the field, from the FormControl.'],
            ['Caption and message', 'The rule before people type, and the explanation when something is wrong.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li><b>Set {c('autoComplete')}.</b> {c('current-password')} to sign in, {c('new-password')} to choose one. Password managers depend on it.</li>
          <li><b>Do not block paste.</b> People who use a password manager paste long passwords, and blocking it pushes them to weaker ones.</li>
          <li><b>Say the rule before people type,</b> in a caption, not only after an error.</li>
          <li><b>Keep the show button.</b> People type on small screens and cannot see what they hit. The button costs one click.</li>
          <li><b>Ask twice only when a typo would lock people out,</b> like when creating an account or changing a password. To sign in, the show button is enough. When you ask twice, say whether the two match.</li>
          <li><b>Keep the Caps Lock warning on.</b> It costs nothing and saves people from typing a wrong password at sign-in.</li>
          <li><b>Show the rules of a new password</b> with {c('PasswordRules')}, under the field.</li>
        </ul>
      </DocsSection>

      <DocsSection id="content" title="Content">
        <ul>
          <li>The <b>label</b> is “Password”, or “New password” when people choose one.</li>
          <li>The <b>caption</b> states the rule in plain words: “Use at least 12 characters.”</li>
          <li>The <b>message</b> says what to fix: “The password is too short.”</li>
          <li>When the rule is met, the message confirms it: “The password is long enough.”</li>
        </ul>
        <DoDont
          do="Say the rule before people type."
          dont="Do not show the rule only after the error."
          doSample={
            <FormControl width="14rem">
              <FormControl.Label>New password</FormControl.Label>
              <PasswordInput autoComplete="new-password" />
              <FormControl.Caption>Use at least 12 characters.</FormControl.Caption>
            </FormControl>
          }
          dontSample={
            <FormControl width="14rem">
              <FormControl.Label>New password</FormControl.Label>
              <PasswordInput autoComplete="new-password" validationStatus="error" defaultValue="abc" />
              <FormControl.Validation variant="danger">Invalid password.</FormControl.Validation>
            </FormControl>
          }
        />
      </DocsSection>

      <DocsSection id="other" title="When to use another one">
        <ul>
          <li>For a username, an email or a phone number, use a {c('TextInput')} with the right {c('type')} and an icon.</li>
          <li>For a value that is secret only in the way it is shown, like an access key, a {c('PasswordInput')} with another {c('leadingVisual')} works too.</li>
          <li>For a code sent by SMS, use a {c('TextInput')} with {c('inputMode="numeric"')} and {c('autoComplete="one-time-code"')}.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
