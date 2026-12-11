import { useId, useState, type KeyboardEvent } from 'react'
import './Tabs.scss'

export type Tab = { label: string; count?: number }

type TabsProps = {
  items: Tab[]
  /** Nome da lista de abas, lido por leitores de tela. */
  label: string
  defaultIndex?: number
}

/** Abas com sublinhado. A aba escolhida ganha um traço em teal. */
export function Tabs({ items, label, defaultIndex = 0 }: TabsProps) {
  const id = useId()
  const [selected, setSelected] = useState(defaultIndex)

  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    event.preventDefault()
    const next = (selected + step + items.length) % items.length
    setSelected(next)
    document.getElementById(`${id}-${next}`)?.focus()
  }

  return (
    <div className="tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
      {items.map((item, index) => (
        <button
          key={item.label}
          id={`${id}-${index}`}
          type="button"
          role="tab"
          className="tabs__tab"
          aria-selected={index === selected}
          tabIndex={index === selected ? 0 : -1}
          onClick={() => setSelected(index)}
        >
          {item.label}
          {item.count !== undefined && <span className="tabs__count">{item.count}</span>}
        </button>
      ))}
    </div>
  )
}
