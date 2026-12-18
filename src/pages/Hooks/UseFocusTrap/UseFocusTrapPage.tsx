import { useRef, useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { TextInput } from '../../../components/atoms/TextInput/TextInput.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { useFocusTrap } from '../../../hooks/useFocusTrap.ts'
import { useOnEscapePress } from '../../../hooks/useOnEscapePress.ts'
import { c, hookLink, stack } from '../helpers.tsx'
import { HookPage, Panel } from '../hook.tsx'

const IMPORTS = [
  "import { useRef, useState } from 'react'",
  "import { Button } from './components/atoms/Button/Button.tsx'",
  "import { TextInput } from './components/atoms/TextInput/TextInput.tsx'",
  "import { useFocusTrap } from './hooks/useFocusTrap.ts'",
  "import { useOnEscapePress } from './hooks/useOnEscapePress.ts'",
]

function TrapDemo() {
  const ref = useRef<HTMLDivElement>(null)
  const [editing, setEditing] = useState(false)
  useFocusTrap(ref, { enabled: editing })
  useOnEscapePress(() => setEditing(false), editing)
  return (
    <div style={stack}>
      <Button variant="secondary" onClick={() => setEditing(true)}>
        Edit note
      </Button>
      {editing && (
        <Panel>
          <div ref={ref} tabIndex={-1} style={stack}>
            <TextInput aria-label="Note" placeholder="Write a note" />
            <div style={{ display: 'flex', gap: 'var(--space-xs)' }}>
              <Button variant="primary" onClick={() => setEditing(false)}>
                Save
              </Button>
              <Button variant="secondary" onClick={() => setEditing(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </Panel>
      )}
    </div>
  )
}

function InitialDemo() {
  const ref = useRef<HTMLDivElement>(null)
  const saveRef = useRef<HTMLButtonElement>(null)
  const [editing, setEditing] = useState(false)
  useFocusTrap(ref, { enabled: editing, initialFocusRef: saveRef })
  useOnEscapePress(() => setEditing(false), editing)
  return (
    <div style={stack}>
      <Button variant="secondary" onClick={() => setEditing(true)}>
        Review changes
      </Button>
      {editing && (
        <Panel>
          <div ref={ref} tabIndex={-1} style={stack}>
            <span>3 transactions will be imported.</span>
            <div style={{ display: 'flex', gap: 'var(--space-xs)' }}>
              <Button variant="secondary" onClick={() => setEditing(false)}>
                Cancel
              </Button>
              <Button ref={saveRef} variant="primary" onClick={() => setEditing(false)}>
                Import
              </Button>
            </div>
          </div>
        </Panel>
      )}
    </div>
  )
}

export function UseFocusTrapPage() {
  return (
    <HookPage
      name="useFocusTrap"
      source="src/hooks/useFocusTrap.ts"
      importFrom="./hooks/useFocusTrap.ts"
      related={[
        <>{hookLink('useOnEscapePress')}: a trap needs a way out. Esc is the one people expect.</>,
        <>{hookLink('useClickOutside')}: the pointer way out.</>,
        <>The Dialog component already traps focus. Reach for this hook only when you build your own surface.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Turn it on while the surface is open. Focus goes to the first thing Tab can reach, Tab and Shift+Tab wrap around
            inside, and when it turns off, focus goes back to the button that opened it.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="EditNote"
            setup={`const ref = useRef<HTMLDivElement>(null)
const [editing, setEditing] = useState(false)
useFocusTrap(ref, { enabled: editing })
useOnEscapePress(() => setEditing(false), editing)`}
            code={`<Button onClick={() => setEditing(true)}>Edit note</Button>
{editing && (
  <div ref={ref} tabIndex={-1}>
    <TextInput aria-label="Note" />
    <Button onClick={() => setEditing(false)}>Save</Button>
    <Button onClick={() => setEditing(false)}>Cancel</Button>
  </div>
)}`}
          >
            <TrapDemo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="initial-focus" title="Choose where focus starts">
          <p>
            By default focus starts on the first control. When the safe choice is another one, like the main action of a
            review, point {c('initialFocusRef')} at it.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="ReviewChanges"
            setup={`const ref = useRef<HTMLDivElement>(null)
const importRef = useRef<HTMLButtonElement>(null)
useFocusTrap(ref, { enabled: open, initialFocusRef: importRef })`}
            code={`<div ref={ref} tabIndex={-1}>
  <span>3 transactions will be imported.</span>
  <Button onClick={cancel}>Cancel</Button>
  <Button ref={importRef} variant="primary" onClick={confirm}>Import</Button>
</div>`}
          >
            <InitialDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          columns={['Argument', 'Type', 'Default', 'Description']}
          rows={[
            [c('ref'), c('RefObject<HTMLElement | null>'), '–', 'The element that holds focus. Give it tabIndex={-1}, so it can hold focus when nothing inside can.'],
            [c('options.enabled'), c('boolean'), c('true'), 'Turns the trap on and off. Turning on moves focus in; turning off gives it back.'],
            [c('options.initialFocusRef'), c('RefObject<HTMLElement | null>'), 'First tabbable', 'Who gets focus when it turns on.'],
            [c('options.returnFocusRef'), c('RefObject<HTMLElement | null>'), 'The previous focus', 'Who gets focus when it turns off.'],
            [c('options.restoreFocus'), c('boolean'), c('true'), 'Set false to move focus yourself when it turns off.'],
          ]}
        />
        <p>It returns nothing.</p>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>Always give the person a way out with the keyboard: Esc, or a visible close button.</li>
          <li>A trap alone does not hide the rest of the page from screen readers. For a modal surface, use the Dialog component.</li>
          <li>Turn it off, do not unmount it before, so that focus can go back to where it was.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
