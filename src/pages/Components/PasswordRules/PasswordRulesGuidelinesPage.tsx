import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { PasswordRules } from '../../../components/molecules/PasswordRules/PasswordRules.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const rules = [
  { label: 'At least 8 characters', test: (value: string) => value.length >= 8 },
  { label: 'A number', test: (value: string) => /\d/.test(value) },
]

export function PasswordRulesGuidelinesPage() {
  return (
    <ComponentPage
      name="PasswordRules"
      slug="passwordrules"
      description="PasswordRules lists what a new password needs and marks each rule as people type"
      status="Ready"
      source="src/components/molecules/PasswordRules"
      storybookId="molecules-passwordrules"
    >
      <DocsSection id="anatomy" title="Anatomy">
        <DocsTable
          columns={['Part', 'Description']}
          rows={[
            ['Title', 'Names the list: "Password requirements".'],
            ['Rule', 'One requirement, in a short phrase.'],
            ['Mark', 'A circle while pending, a check when met, an X when pending after a failed send.'],
            ['State text', 'Says "met" or "not met" for assistive technology, so the state does not rely on the icon or the color.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li><b>Show the rules before people type,</b> not only after an error. The list is on screen from the start.</li>
          <li><b>Keep pending rules neutral</b> while people type. Use {c('invalid')} only after they tried to send the form.</li>
          <li><b>Write each rule as a short phrase,</b> the same way: "At least 8 characters", "A number".</li>
          <li><b>Do not ask for more than you need.</b> Every rule is one more thing for people to get wrong. Length helps more than special characters.</li>
          <li><b>Do not show a strength meter.</b> Simple rules do not tell how strong a password is, and a green bar suggests they do.</li>
          <li><b>Check the same rules on the server.</b> The list only helps people. It does not protect anything.</li>
        </ul>
      </DocsSection>

      <DocsSection id="content" title="Content">
        <ul>
          <li>Each <b>rule</b> is a requirement, not an order: "A number", not "You must add a number".</li>
          <li>The <b>title</b> can say it differently when it fits the form: "Your password needs:".</li>
        </ul>
        <DoDont
          do="Say what the password needs."
          dont="Do not describe the rule as a prohibition."
          doSample={<PasswordRules value="" rules={rules} />}
          dontSample={
            <PasswordRules
              value=""
              rules={[
                { label: 'Do not use fewer than 8 characters', test: (value) => value.length >= 8 },
                { label: 'Do not forget a number', test: (value) => /\d/.test(value) },
              ]}
            />
          }
        />
      </DocsSection>

      <DocsSection id="other" title="When to use another one">
        <ul>
          <li>For a single rule, say it in the field's caption: {c('FormControl.Caption')}, "Use at least 12 characters."</li>
          <li>To say that two passwords match, use a {c('FormControl.Validation')} under the confirm field.</li>
          <li>For a rule that only the server can check, like a password that was leaked, use a {c('FormControl.Validation')} after sending.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
