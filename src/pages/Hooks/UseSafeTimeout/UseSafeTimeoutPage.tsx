import { useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { useSafeTimeout } from '../../../hooks/useSafeTimeout.ts'
import { c, hookLink } from '../helpers.tsx'
import { HookPage } from '../hook.tsx'

const IMPORTS = [
  "import { useRef, useState } from 'react'",
  "import { Button } from './components/atoms/Button/Button.tsx'",
  "import { useSafeTimeout } from './hooks/useSafeTimeout.ts'",
]

function SavedDemo() {
  const { setSafeTimeout, clearSafeTimeout } = useSafeTimeout()
  const timer = useRef<number | undefined>(undefined)
  const [saved, setSaved] = useState(false)
  const save = () => {
    setSaved(true)
    clearSafeTimeout(timer.current)
    timer.current = setSafeTimeout(() => setSaved(false), 2000)
  }
  return (
    <Button variant="secondary" leadingVisual={saved ? Check : undefined} onClick={save}>
      {saved ? 'Saved' : 'Save'}
    </Button>
  )
}

export function UseSafeTimeoutPage() {
  return (
    <HookPage
      name="useSafeTimeout"
      source="src/hooks/useSafeTimeout.ts"
      importFrom="./hooks/useSafeTimeout.ts"
      related={[
        <>{hookLink('useToast')}: a toast already closes itself. Use this hook for the timers around it.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>
            A plain {c('setTimeout')} keeps running after the component is gone, and then tries to set its state. This one
            is cancelled with the component. Pressing the button again restarts the two seconds.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="SaveButton"
            setup={`const { setSafeTimeout, clearSafeTimeout } = useSafeTimeout()
const timer = useRef<number | undefined>(undefined)
const [saved, setSaved] = useState(false)

const save = () => {
  setSaved(true)
  clearSafeTimeout(timer.current)
  timer.current = setSafeTimeout(() => setSaved(false), 2000)
}`}
            code={`<Button onClick={save}>{saved ? 'Saved' : 'Save'}</Button>`}
          >
            <SavedDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <p>{c('useSafeTimeout()')} takes no argument. It returns two functions, and both keep the same identity between renders, so they are safe in dependency lists.</p>
        <DocsTable
          columns={['Returns', 'Type', 'Description']}
          rows={[
            [c('setSafeTimeout'), c('(callback: () => void, delay?: number) => number'), 'Like setTimeout. Returns the id.'],
            [c('clearSafeTimeout'), c('(id: number | undefined) => void'), 'Like clearTimeout. An undefined id does nothing.'],
          ]}
        />
        <p>When the component leaves the screen, every timeout that is still waiting is cleared.</p>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>Do not hide something the person is reading, or a message they still need, on a timer. Give a way to keep it.</li>
          <li>A message that disappears must be announced when it appears, for example in a {c('role="status"')} region.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
