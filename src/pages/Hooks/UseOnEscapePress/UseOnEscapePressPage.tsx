import { useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { useOnEscapePress } from '../../../hooks/useOnEscapePress.ts'
import { c, hookLink, stack } from '../helpers.tsx'
import { HookPage, Panel } from '../hook.tsx'

const IMPORTS = [
  "import { useState } from 'react'",
  "import { Button } from './components/atoms/Button/Button.tsx'",
  "import { useOnEscapePress } from './hooks/useOnEscapePress.ts'",
]

function EscapeDemo() {
  const [open, setOpen] = useState(false)
  useOnEscapePress(() => setOpen(false), open)
  return (
    <div style={stack}>
      <Button variant="secondary" aria-expanded={open} onClick={() => setOpen(!open)}>
        Details
      </Button>
      {open && <Panel>Press Esc to close this box.</Panel>}
    </div>
  )
}

export function UseOnEscapePressPage() {
  return (
    <HookPage
      name="useOnEscapePress"
      source="src/hooks/useOnEscapePress.ts"
      importFrom="./hooks/useOnEscapePress.ts"
      related={[
        <>{hookLink('useClickOutside')}: the pointer way out. Offer both.</>,
        <>{hookLink('useFocusTrap')}: a trap without Esc is a trap.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>Pass the function, and turn the listening on only while there is something to close.</p>
          <CodeExample
            imports={IMPORTS}
            name="Details"
            setup={`const [open, setOpen] = useState(false)
useOnEscapePress(() => setOpen(false), open)`}
            code={`<Button aria-expanded={open} onClick={() => setOpen(!open)}>Details</Button>
{open && <Panel>Press Esc to close this box.</Panel>}`}
          >
            <EscapeDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          columns={['Argument', 'Type', 'Default', 'Description']}
          rows={[
            [c('onEscape'), c('(event: KeyboardEvent) => void'), '–', 'Called when Esc is pressed. It can be written inline: a new function does not restart the listener.'],
            [c('enabled'), c('boolean'), c('true'), 'Listens only while it is true.'],
          ]}
        />
        <p>
          It listens on the document. An Esc that other code already handled, with {c('event.preventDefault()')}, is
          ignored, so an inner surface, like an open menu, can take the key before the one under it.
        </p>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>Esc should close the top layer only. If two surfaces are open, handle it in the inner one and call {c('preventDefault()')}.</li>
          <li>When a surface closes, give focus back to the control that opened it.</li>
          <li>Do not use Esc to discard typed work without a warning.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
