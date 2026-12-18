import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { useMediaQuery } from '../../../hooks/useMediaQuery.ts'
import { c } from '../helpers.tsx'
import { HookPage, Panel } from '../hook.tsx'

const IMPORTS = ["import { useMediaQuery } from './hooks/useMediaQuery.ts'"]

function QueryDemo() {
  const narrow = useMediaQuery('(width < 48rem)')
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  return (
    <Panel>
      <ul style={{ margin: 0, paddingInlineStart: 'var(--space-lg)' }}>
        <li>
          Narrow screen, below 48rem: <b>{narrow ? 'yes' : 'no'}</b>
        </li>
        <li>
          Reduced motion: <b>{reduced ? 'yes' : 'no'}</b>
        </li>
      </ul>
    </Panel>
  )
}

export function UseMediaQueryPage() {
  return (
    <HookPage
      name="useMediaQuery"
      source="src/hooks/useMediaQuery.ts"
      importFrom="./hooks/useMediaQuery.ts"
      related={[
        <>
          <Link inline to="/patterns/responsive-layout">Responsive layout</Link>: prefer CSS for layout. Use the hook only when
          the markup itself has to change.
        </>,
        <>
          <Link inline to="/foundations/layout">Layout</Link>: the breakpoints of the system.
        </>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>Resize the window to see the answers change. No effect and no state: the hook subscribes to the browser.</p>
          <CodeExample
            imports={IMPORTS}
            name="QueryStatus"
            setup={`const narrow = useMediaQuery('(width < 48rem)')
const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')`}
            code={`<ul>
  <li>Narrow screen: {narrow ? 'yes' : 'no'}</li>
  <li>Reduced motion: {reduced ? 'yes' : 'no'}</li>
</ul>`}
          >
            <QueryDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          columns={['Argument', 'Type', 'Description']}
          rows={[[c('query'), c('string'), 'Any media query, like (width < 48rem) or (prefers-color-scheme: dark).']]}
        />
        <p>
          It returns a {c('boolean')}, true while the query matches. On the server and on the first render without a
          window, it is {c('false')}.
        </p>
      </DocsSection>

      <DocsSection id="guidelines" title="Guidelines">
        <ul>
          <li>Layout belongs to CSS: a media or container query costs nothing and cannot flash the wrong layout.</li>
          <li>Use the hook when the tree changes, like a dialog on a phone and a side panel on a desktop.</li>
          <li>Write widths in rem, as the rest of the system does.</li>
        </ul>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>Respect {c('(prefers-reduced-motion: reduce)')}: when it is true, skip animations you start from JavaScript.</li>
          <li>Both versions of the interface need the same content and the same controls.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
