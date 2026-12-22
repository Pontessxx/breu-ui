import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CopyButton } from '../../../components/atoms/CopyButton/CopyButton.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const row = { display: 'flex', alignItems: 'center', gap: '0.5rem' } as const

export function CopyButtonGuidelinesPage() {
  return (
    <ComponentPage
      name="CopyButton"
      slug="copybutton"
      description="CopyButton copies a text to the clipboard and says how it went"
      status="Ready"
      source="src/components/atoms/CopyButton"
      storybookId="atoms-copybutton"
    >
      <DocsSection id="anatomy" title="Anatomy">
        <DocsTable
          columns={['Part', 'Description']}
          rows={[
            ['Icon', 'A copy icon. It becomes a check after copying, and a warning when it could not copy.'],
            ['Name', 'For assistive technology: “Copy” with the text, or with the label. It does not change after the click.'],
            ['Status message', 'Hidden. Says “Copied” or “Could not copy” to screen readers.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="when" title="When to use it">
        <ul>
          <li>Next to a value that people copy often: an identifier, an account number, a command, a token.</li>
          <li>Inside a {c('CodeBlock')}, where it already comes built in.</li>
          <li>Not for a long text that people need to read before copying. Show the text, and let them select it.</li>
        </ul>
      </DocsSection>

      <DocsSection id="placement" title="Placement">
        <p>
          Put it right after the value it copies, so it is clear what goes to the clipboard. The button has no text, so
          nothing else on the screen should compete with that meaning.
        </p>
        <DoDont
          do="Place it next to the value it copies."
          dont="Do not place it far from the value, where it is not clear what it copies."
          doSample={
            <div style={row}>
              <Code size="md">BR-2026</Code>
              <CopyButton value="BR-2026" />
            </div>
          }
          dontSample={
            <div style={{ ...row, justifyContent: 'space-between', width: '100%' }}>
              <Code size="md">BR-2026</Code>
              <span>Reference of the transfer</span>
              <CopyButton value="BR-2026" />
            </div>
          }
        />
      </DocsSection>

      <DocsSection id="sensitive" title="Sensitive values">
        <p>
          Anything that goes to the clipboard can be read by other programs on the device. Do not offer to copy a password or
          a full card number. For a value that must be copied, like a token shown once, say that it will not be shown again.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
