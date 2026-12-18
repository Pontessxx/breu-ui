import { useRef } from 'react'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { useInView } from '../../../hooks/useInView.ts'
import { c, hookLink, stack } from '../helpers.tsx'
import { HookPage, Panel } from '../hook.tsx'

const IMPORTS = [
  "import { useRef } from 'react'",
  "import { useInView } from './hooks/useInView.ts'",
]

const BOX = {
  height: '8rem',
  overflowY: 'auto' as const,
  padding: 'var(--space-sm)',
  border: 'var(--line-width) solid var(--color-border)',
  borderRadius: 'var(--radius-md)',
}

function InViewBox({ once = false, id }: { once?: boolean; id: string }) {
  const scroller = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const inView = useInView(card, { root: scroller, once })
  return (
    <div style={stack}>
      <p style={{ margin: 0 }}>
        {once ? 'Seen at least once: ' : 'The card is '}
        <strong data-testid={id}>{once ? (inView ? 'yes' : 'no') : inView ? 'in view' : 'out of view'}</strong>
      </p>
      <div ref={scroller} data-testid={id + '-scroller'} role="region" aria-label="Scrollable statement" tabIndex={0} style={BOX}>
        <div style={{ height: '10rem' }}>Scroll down inside this box.</div>
        <div ref={card}>
          <Panel>Balance card</Panel>
        </div>
        <div style={{ height: '10rem' }} />
      </div>
    </div>
  )
}

export function UseInViewPage() {
  return (
    <HookPage
      name="useInView"
      source="src/hooks/useInView.ts"
      importFrom="./hooks/useInView.ts"
      related={[
        <>{hookLink('useResizeObserver')}: the same idea for the size of an element, not its position.</>,
        <>{hookLink('useReducedMotion')}: check it before animating something that just came into view.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Pass the ref of the element. The hook is true while any part of it is inside the window. Here the window is the
            box, set with {c('root')}. Without {c('root')} it is the browser window.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="BalanceCard"
            setup={`const scroller = useRef<HTMLDivElement>(null)
const card = useRef<HTMLDivElement>(null)
const inView = useInView(card, { root: scroller })`}
            code={`<div ref={scroller} style={{ height: '8rem', overflowY: 'auto' }}>
  <div style={{ height: '10rem' }} />
  <div ref={card}>Balance card</div>
  <div style={{ height: '10rem' }} />
</div>
<p>The card is {inView ? 'in view' : 'out of view'}</p>`}
          >
            <InViewBox id="inview" />
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="once" title="Only once">
          <p>
            With {c('once')}, it stays true after the first time and stops observing. Use it to load something when it comes
            near, or to play an entrance animation one time.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="BalanceCard"
            setup={`const seen = useInView(card, { root: scroller, once: true })`}
            code={`<p>Seen at least once: {seen ? 'yes' : 'no'}</p>`}
          >
            <InViewBox id="seen" once />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          columns={['Argument', 'Type', 'Default', 'Description']}
          rows={[
            [c('ref'), c('RefObject<Element | null>'), '–', 'The element to watch.'],
            [c('options.root'), c('RefObject<Element | null>'), 'the window', 'The element that scrolls and works as the window.'],
            [c('options.rootMargin'), c('string'), '–', 'Grows or shrinks the window, as in CSS: 0px 0px -20% 0px.'],
            [c('options.threshold'), c('number'), c('0'), 'How much must show, from 0 to 1.'],
            [c('options.once'), c('boolean'), c('false'), 'Stay true after the first time.'],
          ]}
        />
        <p>It returns a boolean. It is false until the first check, and always false where {c('IntersectionObserver')} does not exist.</p>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>Never hold content back until it is in view if people need it to find the page: search and assistive technology read the whole page.</li>
          <li>For a list that loads more on scroll, keep a visible "Load more" button too, so keyboard users are not stuck.</li>
          <li>If an entrance animation is used, respect {c('prefers-reduced-motion')}.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
