import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function PasswordRulesAccessibilityPage() {
  return (
    <ComponentPage
      name="PasswordRules"
      slug="passwordrules"
      description="PasswordRules lists what a new password needs and marks each rule as people type"
      status="Ready"
      source="src/components/molecules/PasswordRules"
      storybookId="molecules-passwordrules"
    >
      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>The rules are a real list ({c('ul')} and {c('li')}), named by the title, so assistive technology says how many there are.</li>
          <li>Each rule says its state in text, "met" or "not met". The icon and the color are only a second signal, and the icons are hidden from assistive technology.</li>
          <li>A hidden {c('role="status"')} says "3 of 4 requirements met". It changes only when the number changes, so people who use a screen reader do not hear it at every key.</li>
          <li>The pending rules have 4.5:1 contrast on the page background, in both themes.</li>
        </ul>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li><b>Link the list to the field.</b> Give the list an {c('id')} and put it in the field's {c('aria-describedby')}. Then the rules are read when the field gets focus.</li>
          <li><b>Do not rely on color.</b> The state is already in text. Do not hide it.</li>
          <li><b>Check the rules on the server too,</b> and explain a failure with a {c('FormControl.Validation')}.</li>
        </ul>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>On the field, the screen reader reads the label, then the title and each rule with "met" or "not met".</li>
          <li>While typing, it announces the status ("3 of 4 requirements met") only when the number changes.</li>
          <li>For someone who cannot tell green from red, it is still clear which rules are met.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
