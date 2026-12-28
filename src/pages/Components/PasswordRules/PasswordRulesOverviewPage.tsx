import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { FormControl } from '../../../components/molecules/FormControl/FormControl.tsx'
import { PasswordInput } from '../../../components/molecules/PasswordInput/PasswordInput.tsx'
import { PasswordRules, type PasswordRule } from '../../../components/molecules/PasswordRules/PasswordRules.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const PASSWORD = "import { PasswordInput } from './components/molecules/PasswordInput/PasswordInput.tsx'"
const RULES = "import { PasswordRules, type PasswordRule } from './components/molecules/PasswordRules/PasswordRules.tsx'"
const FORM_CONTROL = "import { FormControl } from './components/molecules/FormControl/FormControl.tsx'"
const USE_STATE = "import { useState } from 'react'"

const rules: PasswordRule[] = [
  { label: 'At least 8 characters', test: (value) => value.length >= 8 },
  { label: 'A number', test: (value) => /\d/.test(value) },
  { label: 'An uppercase letter', test: (value) => /\p{Lu}/u.test(value) },
  { label: 'A lowercase letter', test: (value) => /\p{Ll}/u.test(value) },
]

function RulesDemo({ invalid = false, initial = '' }: { invalid?: boolean; initial?: string }) {
  const [password, setPassword] = useState(initial)
  return (
    <div style={{ display: 'grid', gap: '0.75rem' }}>
      <FormControl required>
        <FormControl.Label>New password</FormControl.Label>
        <PasswordInput
          autoComplete="new-password"
          aria-describedby="new-password-rules"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </FormControl>
      <PasswordRules id="new-password-rules" value={password} rules={rules} invalid={invalid} />
    </div>
  )
}

const RULES_CODE = `const rules: PasswordRule[] = [
  { label: 'At least 8 characters', test: (value) => value.length >= 8 },
  { label: 'A number', test: (value) => /\\d/.test(value) },
  { label: 'An uppercase letter', test: (value) => /\\p{Lu}/u.test(value) },
  { label: 'A lowercase letter', test: (value) => /\\p{Ll}/u.test(value) },
]`

export function PasswordRulesOverviewPage() {
  return (
    <ComponentPage
      name="PasswordRules"
      slug="passwordrules"
      description="PasswordRules lists what a new password needs and marks each rule as people type"
      status="Ready"
      source="src/components/molecules/PasswordRules"
      storybookId="molecules-passwordrules"
    >
      <p>
        PasswordRules shows what a new password needs and marks each rule the typed value already meets. It goes under a{' '}
        {c('PasswordInput')}. The rules are yours: you pass a list of {c('label')} and {c('test')}, and the component only
        shows them, so one product can ask for 8 characters and a number, and another for 12 characters.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Under a password field">
          <p>
            Give the list an {c('id')} and put the same id in the field's {c('aria-describedby')}, so the rules are read
            when the field gets focus. Pending rules stay neutral while people type.
          </p>
          <CodeExample
            imports={[USE_STATE, FORM_CONTROL, PASSWORD, RULES]}
            name="PasswordRulesUnderAField"
            code={RULES_CODE + `

const [password, setPassword] = useState('')

<FormControl required>
  <FormControl.Label>New password</FormControl.Label>
  <PasswordInput
    autoComplete="new-password"
    aria-describedby="new-password-rules"
    value={password}
    onChange={(event) => setPassword(event.target.value)}
  />
</FormControl>
<PasswordRules id="new-password-rules" value={password} rules={rules} />`}
          >
            <RulesDemo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="invalid" title="After trying to send">
          <p>
            {c('invalid')} turns the pending rules red and swaps their circle for an X. Use it after the person tried to
            send the form, not while they type: a list that is red from the first letter feels like a scolding.
          </p>
          <CodeExample
            imports={[RULES]}
            name="PasswordRulesInvalid"
            code={`<PasswordRules value="Cofre" rules={rules} invalid />`}
          >
            <PasswordRules value="Cofre" rules={rules} invalid />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="label" title="Another title">
          <p>The title above the list is {c('Password requirements')}. {c('label')} changes it.</p>
          <CodeExample
            imports={[RULES]}
            name="PasswordRulesLabel"
            code={`<PasswordRules value="" rules={rules} label="Your password needs:" />`}
          >
            <PasswordRules value="" rules={rules} label="Your password needs:" />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('value'), c('string'), '–', 'The password being typed. Every rule tests it.'],
            [c('rules'), c('PasswordRule[]'), '–', 'The rules, in the order they are listed. Each one has a label and a test function.'],
            [c('label'), c('string'), c("'Password requirements'"), 'The text above the list. It also names the list for assistive technology.'],
            [c('invalid'), c('boolean'), c('false'), 'Pending rules turn red. Use it after the person tried to send the form.'],
            [c('id'), c('string'), '–', "Put the same id in the field's aria-describedby."],
          ]}
        />
        <p>
          A {c('PasswordRule')} is {c('{ label: string; test: (value: string) => boolean }')}.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
