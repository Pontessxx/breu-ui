import { KeyRound } from 'lucide-react'
import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { FormControl } from '../../../components/molecules/FormControl/FormControl.tsx'
import { PasswordInput } from '../../../components/molecules/PasswordInput/PasswordInput.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const PASSWORD = "import { PasswordInput } from './components/molecules/PasswordInput/PasswordInput.tsx'"
const FORM_CONTROL = "import { FormControl } from './components/molecules/FormControl/FormControl.tsx'"

// O exemplo de "confirmar a senha" precisa de estado para comparar os dois campos.
function NewPasswordDemo() {
  const [password, setPassword] = useState('')
  return (
    <FormControl required>
      <FormControl.Label>New password</FormControl.Label>
      <PasswordInput autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <FormControl.Caption>Use at least 12 characters.</FormControl.Caption>
      {password.length >= 12 && <FormControl.Validation variant="success">The password is long enough.</FormControl.Validation>}
    </FormControl>
  )
}

function ConfirmPasswordDemo() {
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [left, setLeft] = useState(false)
  const match = confirm !== '' && confirm === password
  const mismatch = left && confirm !== '' && !match
  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <FormControl required>
        <FormControl.Label>New password</FormControl.Label>
        <PasswordInput autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </FormControl>
      <FormControl required>
        <FormControl.Label>Confirm password</FormControl.Label>
        <PasswordInput
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => {
            setConfirm(e.target.value)
            setLeft(false)
          }}
          onBlur={() => setLeft(true)}
        />
        {match && <FormControl.Validation variant="success">The passwords match.</FormControl.Validation>}
        {mismatch && <FormControl.Validation variant="danger">The passwords do not match.</FormControl.Validation>}
      </FormControl>
    </div>
  )
}

export function PasswordInputOverviewPage() {
  return (
    <ComponentPage
      name="PasswordInput"
      slug="passwordinput"
      description="PasswordInput is a password field with a button that shows or hides what was typed"
      status="Ready"
      source="src/components/molecules/PasswordInput"
      storybookId="molecules-passwordinput"
    >
      <p>
        PasswordInput is a {c('TextInput')} for passwords. It has a lock icon, a button inside the field that shows
        what was typed, so people can check it before sending, and a warning when Caps Lock is on. It takes the same props as a {c('TextInput')}, and the
        label, caption and message come from a {c('FormControl')}. For other fields, like a username, an email or a phone
        number, use a {c('TextInput')} with the right {c('type')}.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Put it inside a {c('FormControl')}, so the field has a label. Set {c('autoComplete')} to{' '}
            {c('current-password')} when people sign in, so the browser and password managers fill it.
          </p>
          <CodeExample
            imports={[FORM_CONTROL, PASSWORD]}
            name="DefaultPasswordInput"
            code={`<FormControl>
  <FormControl.Label>Password</FormControl.Label>
  <PasswordInput autoComplete="current-password" />
</FormControl>`}
          >
            <FormControl>
              <FormControl.Label>Password</FormControl.Label>
              <PasswordInput autoComplete="current-password" />
            </FormControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="new-password" title="Choosing a new password">
          <p>
            Use {c('new-password')} when people create or change a password, so the browser offers a strong one and does not
            fill the old one. Say the rule in a caption, before people type. When the rule is met, a{' '}
            {c('FormControl.Validation')} with {c('variant="success"')} turns the field green. Keep the caption: the rule
            stays visible.
          </p>
          <CodeExample
            imports={["import { useState } from 'react'", FORM_CONTROL, PASSWORD]}
            name="NewPasswordInput"
            code={`const [password, setPassword] = useState('')

<FormControl required>
  <FormControl.Label>New password</FormControl.Label>
  <PasswordInput
    autoComplete="new-password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />
  <FormControl.Caption>Use at least 12 characters.</FormControl.Caption>
  {password.length >= 12 && (
    <FormControl.Validation variant="success">The password is long enough.</FormControl.Validation>
  )}
</FormControl>`}
          >
            <NewPasswordDemo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="confirm-password" title="Confirming the password">
          <p>
            When people type a new password twice, say whether the second one matches. A {c('FormControl.Validation')} with{' '}
            {c('variant="success"')} turns the border green, and {c('variant="danger"')} turns it red. Wait until the person
            leaves the field to say it does not match: warning at every letter gets in the way.
          </p>
          <CodeExample
            imports={["import { useState } from 'react'", FORM_CONTROL, PASSWORD]}
            name="ConfirmPasswordInput"
            code={`const [password, setPassword] = useState('')
const [confirm, setConfirm] = useState('')
const [left, setLeft] = useState(false)
const match = confirm !== '' && confirm === password
const mismatch = left && confirm !== '' && !match

<FormControl required>
  <FormControl.Label>New password</FormControl.Label>
  <PasswordInput
    autoComplete="new-password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />
</FormControl>

<FormControl required>
  <FormControl.Label>Confirm password</FormControl.Label>
  <PasswordInput
    autoComplete="new-password"
    value={confirm}
    onChange={(e) => {
      setConfirm(e.target.value)
      setLeft(false)
    }}
    onBlur={() => setLeft(true)}
  />
  {match && <FormControl.Validation variant="success">The passwords match.</FormControl.Validation>}
  {mismatch && <FormControl.Validation variant="danger">The passwords do not match.</FormControl.Validation>}
</FormControl>`}
          >
            <ConfirmPasswordDemo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="caps-lock" title="Caps Lock warning">
          <p>
            While people type a hidden password with Caps Lock on, the field says so, under it: “Caps Lock is on”. It is on
            by default, since it helps with any password. {c('capsLockWarning={false}')} turns it off. The browser only
            tells the state of Caps Lock when a key is pressed, so the warning shows after the first key, and goes away when
            Caps Lock is turned off, when the field loses focus, or when the password is shown.
          </p>
          <CodeExample
            imports={[FORM_CONTROL, PASSWORD]}
            name="PasswordInputCapsLock"
            code={`<FormControl>
  <FormControl.Label>Password</FormControl.Label>
  <PasswordInput autoComplete="current-password" capsLockWarning={false} />
</FormControl>`}
          >
            <FormControl>
              <FormControl.Label>Password</FormControl.Label>
              <PasswordInput autoComplete="current-password" capsLockWarning={false} />
            </FormControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="icon" title="Another icon">
          <p>
            The lock comes by default. {c('leadingVisual')} changes it, for a code or a key, for example. The icon is
            decorative.
          </p>
          <CodeExample
            imports={["import { KeyRound } from 'lucide-react'", FORM_CONTROL, PASSWORD]}
            name="PasswordInputWithAnotherIcon"
            code={`<FormControl>
  <FormControl.Label>Access key</FormControl.Label>
  <PasswordInput leadingVisual={KeyRound} autoComplete="off" />
</FormControl>`}
          >
            <FormControl>
              <FormControl.Label>Access key</FormControl.Label>
              <PasswordInput leadingVisual={KeyRound} autoComplete="off" />
            </FormControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="states" title="Error and disabled">
          <p>
            {c('validationStatus="error"')} marks the field as invalid, and a {c('FormControl.Validation')} explains why. A
            disabled field disables the button too.
          </p>
          <CodeExample
            imports={[FORM_CONTROL, PASSWORD]}
            name="PasswordInputStates"
            code={`<FormControl>
  <FormControl.Label>Password</FormControl.Label>
  <PasswordInput validationStatus="error" defaultValue="abc" />
  <FormControl.Validation variant="danger">The password is too short.</FormControl.Validation>
</FormControl>

<FormControl disabled>
  <FormControl.Label>Password</FormControl.Label>
  <PasswordInput defaultValue="secret" />
</FormControl>`}
          >
            <FormControl>
              <FormControl.Label>Password</FormControl.Label>
              <PasswordInput validationStatus="error" defaultValue="abc" />
              <FormControl.Validation variant="danger">The password is too short.</FormControl.Validation>
            </FormControl>
            <FormControl disabled>
              <FormControl.Label>Password</FormControl.Label>
              <PasswordInput defaultValue="secret" />
            </FormControl>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <p>
          PasswordInput takes the props of {c('TextInput')} and of the native {c('input')}, except {c('type')},{' '}
          {c('trailingVisual')} and {c('trailingAction')}: the button at the end is part of the component. The main ones:
        </p>
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('leadingVisual'), c('ComponentType | string'), c('Lock'), 'The icon at the start, inside the field. It is decorative.'],
            [c('autoComplete'), c('string'), '–', 'Use current-password to sign in and new-password to choose one.'],
            [c('controlSize'), c("'sm' | 'md' | 'lg' | 'xl'"), c("'md'"), 'Height and text, from the control scale.'],
            [c('validationStatus'), c("'error' | 'success'"), '–', 'Marks the field as invalid or valid. For the message, use FormControl.Validation.'],
            [c('capsLockWarning'), c('boolean'), c('true'), 'Warns “Caps Lock is on” while a hidden password is typed with Caps Lock on.'],
            [c('disabled'), c('boolean'), c('false'), 'Disables the field and the button.'],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
