import { useId, useRef, useState } from 'react'
import type { KeyboardEvent, ReactElement } from 'react'
import type { ItemElement, PanelProps } from './types.ts'

type TabSetProps = {
  'aria-label': string
  items: ItemElement[]
  panels: ReactElement<PanelProps>[]
  selectedIndex?: number
  defaultSelectedIndex?: number
  onSelect?: (index: number) => void
}

/** A set of tabs: each one opens its panel, in the same page. The panels stay in the page, hidden, to keep what was typed in them. */
export function TabSet({ 'aria-label': label, items: tabs, panels, selectedIndex, defaultSelectedIndex = 0, onSelect }: TabSetProps) {
  const uid = useId()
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
    <div className="underline-tabs underline-tabs--panels">
      <div ref={list} role="tablist" aria-label={label} className="underline-tabs__list">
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
              className="underline-tabs__item"
              onClick={() => select(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {Icon && <Icon className="underline-tabs__icon" aria-hidden="true" />}
              {tab.props.children}
              {tab.props.counter !== undefined && <span className="underline-tabs__counter">{tab.props.counter}</span>}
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
          className="underline-tabs__panel"
        >
          {panel.props.children}
        </div>
      ))}
    </div>
  )
}
