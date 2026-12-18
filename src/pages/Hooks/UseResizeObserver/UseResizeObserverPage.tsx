import { useRef, useState } from 'react'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { useResizeObserver } from '../../../hooks/useResizeObserver.ts'
import { c } from '../helpers.tsx'
import { HookPage, Panel } from '../hook.tsx'

const IMPORTS = [
  "import { useRef, useState } from 'react'",
  "import { useResizeObserver } from './hooks/useResizeObserver.ts'",
]

function ResizeDemo() {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState<number | null>(null)
  useResizeObserver(ref, (entry) => setWidth(entry.contentRect.width / 16))
  const compact = width !== null && width < 24
  return (
    <div
      ref={ref}
      style={{ width: '70%', minWidth: '10rem', maxWidth: '100%', overflow: 'auto', resize: 'horizontal', paddingBlockEnd: 'var(--space-xs)' }}
    >
      <Panel>
        <div>Width: <b>{width === null ? '…' : `${width.toFixed(1)}rem`}</b></div>
        <div>Layout: <b>{compact ? 'compact' : 'regular'}</b></div>
        <div style={{ color: 'var(--color-text-muted)' }}>Drag the corner to resize this box.</div>
      </Panel>
    </div>
  )
}

export function UseResizeObserverPage() {
  return (
    <HookPage
      name="useResizeObserver"
      source="src/hooks/useResizeObserver.ts"
      importFrom="./hooks/useResizeObserver.ts"
      related={[
        <>
          <Link inline to="/patterns/responsive-layout">Responsive layout</Link>: a container query answers most of these
          questions in CSS, with no JavaScript.
        </>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Read the size of an element, not of the window. It runs once when it starts observing, with the size of now, and
            again at every change. Here the box is {c('resize: horizontal')}, so you can drag it.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="WidthReadout"
            setup={`const ref = useRef<HTMLDivElement>(null)
const [width, setWidth] = useState<number | null>(null)
useResizeObserver(ref, (entry) => setWidth(entry.contentRect.width / 16))`}
            code={`<div ref={ref}>
  Width: {width === null ? '…' : \`\${width.toFixed(1)}rem\`}
</div>`}
          >
            <ResizeDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          columns={['Argument', 'Type', 'Description']}
          rows={[
            [c('ref'), c('RefObject<Element | null>'), 'The element to observe. Nothing is observed while the ref is empty.'],
            [c('onResize'), c('(entry: ResizeObserverEntry) => void'), 'Called with the newest measure. It can be written inline: a new function does not restart the observer.'],
          ]}
        />
        <p>
          It returns nothing. The measure is in pixels: divide by 16 to work in rem. The observer is disconnected when the
          component leaves the screen.
        </p>
      </DocsSection>

      <DocsSection id="guidelines" title="Guidelines">
        <ul>
          <li>Prefer a container query when the answer only changes styles.</li>
          <li>Setting state on every change re-renders on every frame of a drag. Store only what the screen needs, like a flag instead of the width.</li>
          <li>Do not resize the observed element from inside the callback, or the browser will report a loop.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
