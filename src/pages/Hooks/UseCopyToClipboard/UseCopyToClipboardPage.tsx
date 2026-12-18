import { Check, Copy, TriangleAlert } from 'lucide-react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { useCopyToClipboard } from '../../../hooks/useCopyToClipboard.ts'
import { c, hookLink, stack } from '../helpers.tsx'
import { HookPage } from '../hook.tsx'

const IMPORTS = [
  "import { Check, Copy, TriangleAlert } from 'lucide-react'",
  "import { Button } from './components/atoms/Button/Button.tsx'",
  "import { useCopyToClipboard } from './hooks/useCopyToClipboard.ts'",
]

function CopyDemo() {
  const { copy, copied, error } = useCopyToClipboard()
  return (
    <div style={stack}>
      <Button variant="secondary" leadingVisual={error ? TriangleAlert : copied ? Check : Copy} onClick={() => void copy('0042-7 / 12345-6')}>
        {error ? 'Could not copy' : copied ? 'Copied' : 'Copy account number'}
      </Button>
      <span role="status" style={{ minHeight: '1.5rem' }}>
        {error ? 'Could not copy the account number' : copied ? 'Account number copied' : ''}
      </span>
    </div>
  )
}

export function UseCopyToClipboardPage() {
  return (
    <HookPage
      name="useCopyToClipboard"
      source="src/hooks/useCopyToClipboard.ts"
      importFrom="./hooks/useCopyToClipboard.ts"
      related={[
        <>{hookLink('useSafeTimeout')}: what brings {c('copied')} back to false, without leaving a timer behind.</>,
        <>{hookLink('useToast')}: for a confirmation that should stay on screen longer than the button.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Call {c('copy')} with the text. {c('copied')} is true for a moment, then goes back by itself. If the browser
            refuses, {c('error')} is true instead, and nothing is thrown.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="CopyAccount"
            setup={`const { copy, copied, error } = useCopyToClipboard()`}
            code={`<Button
  leadingVisual={error ? TriangleAlert : copied ? Check : Copy}
  onClick={() => copy('0042-7 / 12345-6')}
>
  {error ? 'Could not copy' : copied ? 'Copied' : 'Copy account number'}
</Button>
<span role="status">
  {error ? 'Could not copy the account number' : copied ? 'Account number copied' : ''}
</span>`}
          >
            <CopyDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          columns={['Option', 'Type', 'Default', 'Description']}
          rows={[[c('resetAfter'), c('number'), c('1500'), 'Milliseconds until copied and error go back to false.']]}
        />
        <DocsTable
          columns={['Returns', 'Type', 'Description']}
          rows={[
            [c('copy'), c('(text: string) => Promise<boolean>'), 'Writes the text. Resolves to true when it was copied. It never rejects.'],
            [c('copied'), c('boolean'), 'True right after a successful copy.'],
            [c('error'), c('boolean'), 'True right after a failed copy. The browser can refuse when the page is not secure, or the permission is denied.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>The result must be announced. Keep a {c('role="status"')} region on the page, always, and change only its text.</li>
          <li>Do not rely on the icon alone. Change the label too, as in the example.</li>
          <li>When the copy fails, say so. The person may paste the old content without noticing.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
