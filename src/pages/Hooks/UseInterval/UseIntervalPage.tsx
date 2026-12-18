import { useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { useInterval } from '../../../hooks/useInterval.ts'
import { c, hookLink, stack } from '../helpers.tsx'
import { HookPage } from '../hook.tsx'

const IMPORTS = [
  "import { useState } from 'react'",
  "import { Button } from './components/atoms/Button/Button.tsx'",
  "import { useInterval } from './hooks/useInterval.ts'",
]

function RefreshDemo() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(true)
  useInterval(() => setSeconds((current) => current + 1), running ? 1000 : null)
  return (
    <div style={stack}>
      <p style={{ margin: 0 }}>
        Updated <strong data-testid="seconds">{seconds}</strong> s ago. {running ? '' : 'Paused.'}
      </p>
      <div style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap' }}>
        <Button size="sm" variant="secondary" onClick={() => setRunning(!running)}>{running ? 'Pause' : 'Resume'}</Button>
        <Button size="sm" variant="secondary" onClick={() => setSeconds(0)}>Refresh now</Button>
      </div>
    </div>
  )
}

export function UseIntervalPage() {
  return (
    <HookPage
      name="useInterval"
      source="src/hooks/useInterval.ts"
      importFrom="./hooks/useInterval.ts"
      related={[
        <>{hookLink('useSafeTimeout')}: for one wait, not a repetition.</>,
        <>{hookLink('useOnlineStatus')}: do not poll while there is no network.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>
            The function runs every second while {c('delay')} is a number. Pass {c('null')} to pause. The function can
            read the current state without restarting the count.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="Refreshed"
            setup={`const [seconds, setSeconds] = useState(0)
const [running, setRunning] = useState(true)
useInterval(() => setSeconds((current) => current + 1), running ? 1000 : null)`}
            code={`<p>Updated {seconds} s ago. {running ? '' : 'Paused.'}</p>
<Button onClick={() => setRunning(!running)}>{running ? 'Pause' : 'Resume'}</Button>
<Button onClick={() => setSeconds(0)}>Refresh now</Button>`}
          >
            <RefreshDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          columns={['Argument', 'Type', 'Description']}
          rows={[
            [c('callback'), c('() => void'), 'Called on every tick. It can be written inline: changing it does not restart the count.'],
            [c('delay'), c('number | null'), 'Milliseconds between calls. null pauses. Changing it restarts the count.'],
          ]}
        />
        <p>It returns nothing. The interval is cleared when the component leaves the screen.</p>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>Content that updates by itself must be possible to pause (WCAG 2.2.2), as the button in the example does.</li>
          <li>Do not announce every tick. Put a {c('role="status"')} on the part that matters, and only when it changes in a way someone needs to know.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
