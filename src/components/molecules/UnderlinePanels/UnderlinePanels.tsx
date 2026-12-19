import { isValidElement, useId, useRef, useState, type KeyboardEvent, type ReactElement, type ReactNode } from 'react'
import type { Visual } from '../../atoms/Button/Button.tsx'
import { flattenChildren } from '../../../utils/children.ts'
import './UnderlinePanels.scss'

type TabProps = {
  /** The tab's title. Short. */
  children: string
  /** A number next to the title, such as the items in the list. */
  counter?: number | string
  /** An icon before the title. Decorative. */
  leadingVisual?: Visual
}

type PanelProps = {
  /** What shows while the tab is open. */
  children: ReactNode
}

/** A tab. The nth `Tab` opens the nth `Panel`. Only inside `UnderlinePanels`. */
function Tab(_props: TabProps) {
  return null
}
Tab.panelsPart = 'tab'

/** The content of a tab. */
function Panel({ children }: PanelProps) {
  return <>{children}</>
}
Panel.panelsPart = 'panel'


type UnderlinePanelsProps = {
  /** The name of the set of tabs, for screen readers. */
  'aria-label': string
  /** The `UnderlinePanels.Tab` and `UnderlinePanels.Panel` elements, in this order: all the tabs first, then the panels. */
  children: ReactNode
  /** Which tab is open, when the consumer keeps the state. */
  selectedIndex?: number
  /** Which tab opens first, when the component keeps the state. Defaults to the first one. */
  defaultSelectedIndex?: number
  /** Called when the tab changes, by click or by keyboard. */
  onSelect?: (index: number) => void
}

const part = (node: ReactNode) =>
  isValidElement(node) && typeof node.type === 'function' && 'panelsPart' in node.type ? (node.type.panelsPart as string) : undefined

/**
 * Tabs that swap the content of the same page, such as All, Sent and Archived. For views that are pages with
 * their own address, use `UnderlineNav`. A tab opens when the arrow keys give it focus, and the panels stay in the page,
 * hidden, to keep what was typed in them.
 */
export function UnderlinePanels({ 'aria-label': label, children, selectedIndex, defaultSelectedIndex = 0, onSelect }: UnderlinePanelsProps) {
  const uid = useId()
  const nodes = flattenChildren(children)
  const tabs = nodes.filter((node) => part(node) === 'tab') as ReactElement<TabProps>[]
  const panels = nodes.filter((node) => part(node) === 'panel') as ReactElement<PanelProps>[]
  const [own, setOwn] = useState(defaultSelectedIndex)
  const selected = Math.min(selectedIndex ?? own, Math.max(tabs.length - 1, 0))
  const list = useRef<HTMLDivElement>(null)

  const select = (index: number, focus = false) => {
    if (selectedIndex === undefined) setOwn(index)
    onSelect?.(index)
    if (focus) {
      const target = list.current?.querySelectorAll<HTMLElement>('[role=tab]')[index]
      target?.focus()
      // Num conjunto que rola para o lado, a aba nova entra na parte visível.
      target?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    }
  }

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = tabs.length - 1
    const next: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }
    if (!(event.key in next)) return
    event.preventDefault()
    select(next[event.key], true)
  }

  return (
    <div className="underline-panels">
      <div ref={list} role="tablist" aria-label={label} className="underline-panels__list">
        {tabs.map((tab, index) => {
          const Icon = tab.props.leadingVisual
          const current = index === selected
          return (
            <button
              key={index}
              type="button"
              role="tab"
              id={`${uid}-tab-${index}`}
              aria-selected={current}
              aria-controls={`${uid}-panel-${index}`}
              tabIndex={current ? 0 : -1}
              className="underline-panels__tab"
              onClick={() => select(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {Icon && <Icon className="underline-panels__icon" aria-hidden="true" />}
              {tab.props.children}
              {tab.props.counter !== undefined && <span className="underline-panels__counter">{tab.props.counter}</span>}
            </button>
          )
        })}
      </div>
      {panels.map((panel, index) => (
        <div
          key={index}
          role="tabpanel"
          id={`${uid}-panel-${index}`}
          aria-labelledby={`${uid}-tab-${index}`}
          tabIndex={0}
          hidden={index !== selected}
          className="underline-panels__panel"
        >
          {panel.props.children}
        </div>
      ))}
    </div>
  )
}

UnderlinePanels.Tab = Tab
UnderlinePanels.Panel = Panel
