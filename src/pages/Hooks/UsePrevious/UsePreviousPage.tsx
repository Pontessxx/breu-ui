import { useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { usePrevious } from '../../../hooks/usePrevious.ts'
import { c, hookLink, stack } from '../helpers.tsx'
import { HookPage } from '../hook.tsx'

const IMPORTS = [
  "import { useState } from 'react'",
  "import { Button } from './components/atoms/Button/Button.tsx'",
  "import { usePrevious } from './hooks/usePrevious.ts'",
]

const money = (value: number) => value.toLocaleString('en-US')

function BalanceDemo() {
  const [balance, setBalance] = useState(1200)
  const previous = usePrevious(balance)
  const trend = previous === undefined ? 'no change yet' : balance > previous ? 'up' : 'down'
  return (
    <div style={stack}>
      <p style={{ margin: 0 }} data-testid="balance">
        Balance: <strong>{money(balance)}</strong>. Before: <strong>{previous === undefined ? '–' : money(previous)}</strong> ({trend}).
      </p>
      <div style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap' }}>
        <Button size="sm" variant="secondary" onClick={() => setBalance(balance + 50)}>Deposit 50</Button>
        <Button size="sm" variant="secondary" onClick={() => setBalance(balance - 30)}>Withdraw 30</Button>
      </div>
    </div>
  )
}

export function UsePreviousPage() {
  return (
    <HookPage
      name="usePrevious"
      source="src/hooks/usePrevious.ts"
      importFrom="./hooks/usePrevious.ts"
      related={[
        <>{hookLink('useDebouncedValue')}: a value that follows later. This one remembers the value from before.</>,
        <>{hookLink('useReducedMotion')}: check it before animating the difference between the two values.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>
            It returns what the value was before its last change. Use it to tell which way a number moved, or to animate
            from the old value to the new one.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="Balance"
            setup={`const [balance, setBalance] = useState(1200)
const previous = usePrevious(balance)
const trend = previous === undefined ? 'no change yet' : balance > previous ? 'up' : 'down'`}
            code={`<p>Balance: {balance}. Before: {previous ?? '–'} ({trend}).</p>
<Button onClick={() => setBalance(balance + 50)}>Deposit 50</Button>
<Button onClick={() => setBalance(balance - 30)}>Withdraw 30</Button>`}
          >
            <BalanceDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          columns={['Argument', 'Type', 'Description']}
          rows={[[c('value'), c('T'), 'Any value. It is compared with Object.is.']]}
        />
        <p>
          It returns {c('T | undefined')}: {c('undefined')} until the value changes for the first time. Unlike the classic
          version, it does not become the current value when the component renders again for another reason.
        </p>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>If a change is shown only by color or by a movement, say it in text too: "up" or "down", as in the example.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
