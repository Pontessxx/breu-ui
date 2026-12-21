import { useRef, useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { useClickOutside } from '../../../hooks/useClickOutside.ts'
import { c, hookLink, stack } from '../helpers.tsx'
import { HookPage, Panel } from '../hook.tsx'

const IMPORTS = [
  "import { useRef, useState } from 'react'",
  "import { Button } from './components/atoms/Button/Button.tsx'",
  "import { useClickOutside } from './hooks/useClickOutside.ts'",
]

function OutsideDemo() {
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  useClickOutside(ref, open, () => setOpen(false))
  return (
    <div ref={ref} style={stack}>
      <Button variant="secondary" aria-expanded={open} onClick={() => setOpen(!open)}>
        Filters
      </Button>
      {open && <Panel>Click anywhere outside this box to close it.</Panel>}
    </div>
  )
}

export function UseClickOutsidePage() {
  return (
    <HookPage
      name="useClickOutside"
      source="src/hooks/useClickOutside.ts"
      importFrom="./hooks/useClickOutside.ts"
      related={[
        <>{hookLink('useOnEscapePress')}: the keyboard way out. Offer both.</>,
        <>{hookLink('useFocusTrap')}: for a surface that holds focus while it is open.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Put the ref on an element that holds both the trigger and the surface. A click on the trigger then counts as
            inside, and the button keeps toggling the surface by itself.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="FiltersPanel"
            setup={`const ref = useRef<HTMLDivElement>(null)
const [open, setOpen] = useState(false)
useClickOutside(ref, open, () => setOpen(false))`}
            code={`<div ref={ref}>
  <Button aria-expanded={open} onClick={() => setOpen(!open)}>Filters</Button>
  {open && <Panel>Click anywhere outside this box to close it.</Panel>}
</div>`}
          >
            <OutsideDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          columns={['Argument', 'Type', 'Description']}
          rows={[
            [
              c('refs'),
              <>
                {c('RefObject<HTMLElement | null>')}, or an array of them
              </>,
              'The element that counts as inside. With an array, a press inside any of them is inside: use it for a trigger whose surface is drawn elsewhere on the page, such as at the end of the body.',
            ],
            [c('active'), c('boolean'), 'Listens only while it is true. Pass the open state, so a closed surface costs nothing.'],
            [c('onOutside'), c('() => void'), 'Called on a pointer press outside the element. It can be written inline: a new function does not restart the listener.'],
          ]}
        />
        <p>It returns nothing. The listener is on the document, for {c('pointerdown')}, so it also fires for touch and pen.</p>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>A pointer press is the only thing it hears. Never make it the only way to close: pair it with Esc.</li>
          <li>Closing from a click outside should not move focus, because the person chose to go somewhere else.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
