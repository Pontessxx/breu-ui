import { useRef } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { useReducedMotion } from '../../../hooks/useReducedMotion.ts'
import { c, hookLink, stack } from '../helpers.tsx'
import { HookPage } from '../hook.tsx'

const IMPORTS = [
  "import { useRef } from 'react'",
  "import { Button } from './components/atoms/Button/Button.tsx'",
  "import { useReducedMotion } from './hooks/useReducedMotion.ts'",
]

function ScrollDemo() {
  const reduced = useReducedMotion()
  const box = useRef<HTMLDivElement>(null)
  return (
    <div style={stack}>
      <p style={{ margin: 0 }}>
        Reduced motion: <strong data-testid="reduced">{reduced ? 'on' : 'off'}</strong>
      </p>
      <div
        ref={box}
        role="region"
        aria-label="Notes"
        tabIndex={0}
        style={{ height: '4rem', overflowY: 'auto', padding: 'var(--space-sm)', border: 'var(--line-width) solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
      >
        <div style={{ height: '8rem' }}>Notes about the statement.</div>
        <div>End of the notes.</div>
      </div>
      <Button size="sm" variant="secondary" onClick={() => box.current?.scrollTo({ top: box.current.scrollHeight, behavior: reduced ? 'auto' : 'smooth' })}>
        Go to the end
      </Button>
    </div>
  )
}

export function UseReducedMotionPage() {
  return (
    <HookPage
      name="useReducedMotion"
      source="src/hooks/useReducedMotion.ts"
      importFrom="./hooks/useReducedMotion.ts"
      related={[
        <>{hookLink('useMediaQuery')}: what this hook is made of. Use it for any other query.</>,
        <>{hookLink('useInView')}: an entrance animation should respect this setting.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>
            CSS can turn animation off with {c('@media (prefers-reduced-motion: reduce)')}. Use the hook when JavaScript
            decides the motion, such as how to scroll. Change the setting in your system (or in the rendering tab of the
            browser tools) and the label follows.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="Notes"
            setup={`const reduced = useReducedMotion()
const box = useRef<HTMLDivElement>(null)`}
            code={`<Button onClick={() => box.current?.scrollTo({ top: box.current.scrollHeight, behavior: reduced ? 'auto' : 'smooth' })}>
  Go to the end
</Button>`}
          >
            <ScrollDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <p>{c('useReducedMotion()')} takes no argument.</p>
        <DocsTable
          columns={['Returns', 'Type', 'Description']}
          rows={[[c('reduced'), c('boolean'), 'True when the person asked the system for less motion. It follows the setting while the page is open. False on the server.']]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>Less motion does not mean none. Keep changes of state visible, with a fade or an instant change, and drop the large movements.</li>
          <li>Never make the information depend on the animation. It must be readable in the final frame.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
