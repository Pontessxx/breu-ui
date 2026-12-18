import { useState } from 'react'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { TextInput } from '../../../components/atoms/TextInput/TextInput.tsx'
import { useKeyboardShortcut } from '../../../hooks/useKeyboardShortcut.ts'
import { c, hookLink, stack } from '../helpers.tsx'
import { HookPage, Panel } from '../hook.tsx'

const IMPORTS = [
  "import { useState } from 'react'",
  "import { useKeyboardShortcut } from './hooks/useKeyboardShortcut.ts'",
]

function PaletteDemo() {
  const [open, setOpen] = useState(false)
  useKeyboardShortcut('mod+/', () => setOpen((current) => !current))
  useKeyboardShortcut('escape', () => setOpen(false), { enabled: open, allowInInput: true })
  return (
    <div style={stack}>
      <p style={{ margin: 0 }}>
        Press <kbd>Ctrl</kbd> + <kbd>/</kbd> (<kbd>Cmd</kbd> + <kbd>/</kbd> on a Mac).
      </p>
      <Panel>{open ? 'Command palette is open. Press Esc to close.' : 'Command palette is closed.'}</Panel>
    </div>
  )
}

function PlainKeyDemo() {
  const [count, setCount] = useState(0)
  useKeyboardShortcut('n', () => setCount((current) => current + 1))
  return (
    <div style={stack}>
      <TextInput aria-label="Note" placeholder="Type an n here: it does not count" />
      <p style={{ margin: 0 }}>
        New transactions started with N: <strong data-testid="n-count">{count}</strong>
      </p>
    </div>
  )
}

export function UseKeyboardShortcutPage() {
  return (
    <HookPage
      name="useKeyboardShortcut"
      source="src/hooks/useKeyboardShortcut.ts"
      importFrom="./hooks/useKeyboardShortcut.ts"
      related={[
        <>{hookLink('useOnEscapePress')}: the same idea, only for Esc.</>,
        <>{hookLink('useDisclosure')}: the state of the thing the shortcut opens.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="With a modifier">
          <p>
            {c('mod')} is Cmd on a Mac and Ctrl everywhere else. A shortcut with a modifier works even while the person is
            typing in a field.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="Palette"
            setup={`const [open, setOpen] = useState(false)
useKeyboardShortcut('mod+/', () => setOpen((current) => !current))
useKeyboardShortcut('escape', () => setOpen(false), { enabled: open, allowInInput: true })`}
            code={`<p>{open ? 'Command palette is open.' : 'Command palette is closed.'}</p>`}
          >
            <PaletteDemo />
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="plain-key" title="A single key">
          <p>
            A key alone, like {c('n')}, is ignored while the focus is in a text field, a select or an editable area.
            Type in the field below: the count does not move. Click outside it and press N.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="NewTransaction"
            setup={`const [count, setCount] = useState(0)
useKeyboardShortcut('n', () => setCount((current) => current + 1))`}
            code={`<TextInput aria-label="Note" />
<p>New transactions started with N: {count}</p>`}
          >
            <PlainKeyDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          columns={['Argument', 'Type', 'Default', 'Description']}
          rows={[
            [c('shortcut'), c('string'), '–', 'Keys joined by +, like mod+k, mod+/, alt+arrowup, escape or n. Modifiers: mod, ctrl, alt, shift. Lower case.'],
            [c('onShortcut'), c('(event: KeyboardEvent) => void'), '–', 'Called when it matches. It can be written inline.'],
            [c('options.enabled'), c('boolean'), c('true'), 'Turns the listening on and off.'],
            [c('options.allowInInput'), c('boolean'), c('false'), 'Lets a shortcut without a modifier work while typing in a field.'],
            [c('options.preventDefault'), c('boolean'), c('true'), 'Stops the browser action for that key.'],
          ]}
        />
        <p>
          A held key does not repeat the call, and neither does a key pressed during IME composition. For letters and
          digits the modifiers must match exactly: {c('mod+k')} does not fire on Ctrl + Shift + K. For any other key, Shift
          is ignored, because the character itself may need it. Write the character the key produces: {c('?')}, not{' '}
          {c('shift+/')}.
        </p>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>A shortcut is a second way, never the only one. The same action must be reachable by a visible control.</li>
          <li>Show the shortcut where the action is, for example in a tooltip or a menu item.</li>
          <li>Single-key shortcuts must be possible to turn off or change, so they do not clash with speech input (WCAG 2.1.4).</li>
          <li>Avoid shortcuts the browser or the system already uses. An event that something else already handled ({c('defaultPrevented')}) is skipped.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
