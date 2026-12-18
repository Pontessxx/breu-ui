import { useRef } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { useFocusZone } from '../../../hooks/useFocusZone.ts'
import { c, hookLink } from '../helpers.tsx'
import { HookPage } from '../hook.tsx'

const IMPORTS = [
  "import { useRef } from 'react'",
  "import { Button } from './components/atoms/Button/Button.tsx'",
  "import { useFocusZone } from './hooks/useFocusZone.ts'",
]

function ToolbarDemo() {
  const ref = useRef<HTMLDivElement>(null)
  useFocusZone(ref, { direction: 'horizontal' })
  return (
    <div ref={ref} role="toolbar" aria-label="Statement actions" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap' }} data-testid="toolbar">
      <Button size="sm" variant="secondary">Download</Button>
      <Button size="sm" variant="secondary">Print</Button>
      <Button size="sm" variant="secondary" disabled>Share</Button>
      <Button size="sm" variant="secondary">Archive</Button>
    </div>
  )
}

function ListDemo() {
  const ref = useRef<HTMLDivElement>(null)
  useFocusZone(ref, { direction: 'vertical', wrap: false })
  return (
    <div ref={ref} role="group" aria-label="Accounts" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-xs)' }} data-testid="vlist">
      <Button size="sm" variant="secondary">Checking</Button>
      <Button size="sm" variant="secondary">Savings</Button>
      <Button size="sm" variant="secondary">Investments</Button>
    </div>
  )
}

export function UseFocusZonePage() {
  return (
    <HookPage
      name="useFocusZone"
      source="src/hooks/useFocusZone.ts"
      importFrom="./hooks/useFocusZone.ts"
      related={[
        <>{hookLink('useFocusTrap')}: keeps focus inside an area. A zone moves it between items, a trap keeps it in.</>,
        <>{hookLink('useKeyboardShortcut')}: for keys that run an action, not move focus.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Toolbar">
          <p>
            The group becomes one stop of the Tab key. Inside it, the arrows move between the buttons, and Home and End go to
            the first and the last. The disabled button is skipped. Tab leaves the group, and coming back lands on the
            button you were on.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="StatementActions"
            setup={`const ref = useRef<HTMLDivElement>(null)
useFocusZone(ref, { direction: 'horizontal' })`}
            code={`<div ref={ref} role="toolbar" aria-label="Statement actions">
  <Button>Download</Button>
  <Button>Print</Button>
  <Button disabled>Share</Button>
  <Button>Archive</Button>
</div>`}
          >
            <ToolbarDemo />
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="vertical" title="Vertical, without wrapping">
          <p>With {c('wrap: false')} the focus stops at the first and the last item.</p>
          <CodeExample
            imports={IMPORTS}
            name="Accounts"
            setup={`const ref = useRef<HTMLDivElement>(null)
useFocusZone(ref, { direction: 'vertical', wrap: false })`}
            code={`<div ref={ref} role="group" aria-label="Accounts">
  <Button>Checking</Button>
  <Button>Savings</Button>
  <Button>Investments</Button>
</div>`}
          >
            <ListDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          columns={['Argument', 'Type', 'Default', 'Description']}
          rows={[
            [c('ref'), c('RefObject<HTMLElement | null>'), '–', 'The element that holds the items.'],
            [c('options.direction'), c('"horizontal" | "vertical" | "both"'), c('"both"'), 'Which arrows move. In right-to-left text, left and right swap.'],
            [c('options.wrap'), c('boolean'), c('true'), 'From the last item back to the first, and the other way.'],
            [c('options.itemSelector'), c('string'), 'buttons, links and items', 'Which elements are the items.'],
            [c('options.enabled'), c('boolean'), c('true'), 'Turns the zone off.'],
          ]}
        />
        <p>
          The hook sets {c('tabindex')} on the items: 0 on the active one and -1 on the rest. The active one is the last
          focused. At the start it is the one marked with {c('aria-selected')}, {c('aria-checked')} or {c('aria-current')},
          or else the first. The items are read again on every render of the component that calls the hook. It does
          nothing while typing in a field.
        </p>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>Give the group a role that says what it is, such as {c('toolbar')}, {c('menu')} or {c('radiogroup')}, and a name.</li>
          <li>Do not put a zone around things that people expect to reach one by one with Tab, such as a form.</li>
          <li>The hook moves focus only. Selecting with Enter or Space is still the item's job.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
