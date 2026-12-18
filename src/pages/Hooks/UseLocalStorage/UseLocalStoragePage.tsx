import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { ToggleSwitch } from '../../../components/atoms/ToggleSwitch/ToggleSwitch.tsx'
import { useLocalStorage } from '../../../hooks/useLocalStorage.ts'
import { c, hookLink, stack } from '../helpers.tsx'
import { HookPage } from '../hook.tsx'

const IMPORTS = [
  "import { ToggleSwitch } from './components/atoms/ToggleSwitch/ToggleSwitch.tsx'",
  "import { useLocalStorage } from './hooks/useLocalStorage.ts'",
]

function CompactDemo() {
  const [compact, setCompact, reset] = useLocalStorage('docs-demo-compact-table', false)
  return (
    <div style={stack}>
      <ToggleSwitch checked={compact} onChange={(event) => setCompact(event.target.checked)}>
        Compact table
      </ToggleSwitch>
      <p style={{ margin: 0 }}>
        Saved value: <strong data-testid="compact">{String(compact)}</strong>. Reload the page and it stays.
      </p>
      <Button size="sm" variant="secondary" onClick={reset}>
        Forget it
      </Button>
    </div>
  )
}

function CounterDemo() {
  const [count, setCount] = useLocalStorage('docs-demo-counter', 0)
  return (
    <Button variant="secondary" onClick={() => setCount((current) => current + 1)}>
      Opened {count} times
    </Button>
  )
}

export function UseLocalStoragePage() {
  return (
    <HookPage
      name="useLocalStorage"
      source="src/hooks/useLocalStorage.ts"
      importFrom="./hooks/useLocalStorage.ts"
      related={[
        <>{hookLink('useTheme')}: the theme is also kept in localStorage, with its own small module.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>
            It works like {c('useState')}, with the key as the first argument. The value is stored as JSON, and comes
            back when the page is reloaded.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="TableDensity"
            setup={`const [compact, setCompact, reset] = useLocalStorage('compact-table', false)`}
            code={`<ToggleSwitch checked={compact} onChange={(event) => setCompact(event.target.checked)}>
  Compact table
</ToggleSwitch>
<Button onClick={reset}>Forget it</Button>`}
          >
            <CompactDemo />
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="updater" title="With a function">
          <p>The setter also takes a function of the current value, like {c('useState')}. Two components with the same key stay equal, also across tabs.</p>
          <CodeExample
            imports={["import { Button } from './components/atoms/Button/Button.tsx'", "import { useLocalStorage } from './hooks/useLocalStorage.ts'"]}
            name="Counter"
            setup={`const [count, setCount] = useLocalStorage('counter', 0)`}
            code={`<Button onClick={() => setCount((current) => current + 1)}>Opened {count} times</Button>`}
          >
            <CounterDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          columns={['Argument', 'Type', 'Description']}
          rows={[
            [c('key'), c('string'), 'Where it is stored. Prefix it with the app name to avoid clashes.'],
            [c('initialValue'), c('T'), 'Used while nothing is stored, or when what is stored is not valid JSON. It is read once.'],
          ]}
        />
        <DocsTable
          columns={['Returns', 'Type', 'Description']}
          rows={[
            [c('value'), c('T'), 'The stored value, or the initial one.'],
            [c('setValue'), c('(next: T | ((current: T) => T)) => void'), 'Stores a new value.'],
            [c('remove'), c('() => void'), 'Deletes the key. The value goes back to the initial one.'],
          ]}
        />
        <p>
          If the browser denies the storage (private windows, a full quota), the state still works for as long as the page
          is open, and the value is simply not kept. On the server the initial value is used.
        </p>
      </DocsSection>

      <DocsSection id="guidelines" title="Guidelines">
        <ul>
          <li>Keep only preferences here: density, last tab, a dismissed tip. Never tokens, balances or personal data, since anything on the page can read them.</li>
          <li>The value must survive being missing. Someone can clear the storage at any time.</li>
          <li>Keep it small and serializable. A function or a Date does not survive JSON.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
