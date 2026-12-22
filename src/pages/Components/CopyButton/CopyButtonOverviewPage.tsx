import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CopyButton } from '../../../components/atoms/CopyButton/CopyButton.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { CopyButton } from './components/atoms/CopyButton/CopyButton.tsx'"

export function CopyButtonOverviewPage() {
  return (
    <ComponentPage
      name="CopyButton"
      slug="copybutton"
      description="CopyButton copies a text to the clipboard and says how it went"
      status="Ready"
      source="src/components/atoms/CopyButton"
      storybookId="atoms-copybutton"
    >
      <p>
        CopyButton is a small icon button that copies a text to the clipboard. The icon changes to a check when it copied, and
        to a warning when it could not. It is what a {c('CodeBlock')} uses. To copy and show your own feedback, use the{' '}
        <Link inline to="/hooks/useCopyToClipboard">useCopyToClipboard</Link> hook.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            {c('value')} is the text that goes to the clipboard. The name of the button says what it copies, like “Copy
            BR-2026”.
          </p>
          <CodeExample imports={[IMPORT]} name="DefaultCopyButton" code={`<CopyButton value="BR-2026" />`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Code size="md">BR-2026</Code>
              <CopyButton value="BR-2026" />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="label" title="Naming a long value">
          <p>
            The name is “Copy” followed by the text, which is fine for a short value and long to hear for a long one. Pass{' '}
            {c('label')} to say what is copied instead. The {c('CodeBlock')} does this: its button is named “Copy” followed by
            the title, and the word code.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="CopyButtonWithLabel"
            code={`<CopyButton value="Transfer of R$ 2,400 to the landlord, due on the 5th" label="the transfer note" />`}
          >
            <CopyButton value="Transfer of R$ 2,400 to the landlord, due on the 5th" label="the transfer note" />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="feedback" title="Feedback">
          <p>
            After a click, the icon becomes a check. If the browser refuses, which happens when the page is not secure or the
            permission is denied, the icon becomes a warning. Both go back to normal after a moment. The name of the button
            does not change: the result is also said by a hidden status message, “Copied” or “Could not copy”, so a screen
            reader announces it.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('value'), c('string'), 'Required', 'The text that goes to the clipboard.'],
            [c('label'), c('string'), 'The value', 'What is being copied, for the name of the button. Pass it when the value is long.'],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
