import { Ellipsis, type LucideIcon } from 'lucide-react'
import { useCallback, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useClickOutside } from '../../../hooks/useClickOutside.ts'
import { Button } from '../../atoms/Button/Button.tsx'
import './ActionBar.scss'

export type ActionBarButton = {
  /** O nome da ação. Vira o `aria-label` e a dica do botão, e o texto no menu de excesso. */
  label: string
  /** Obrigatório quando a barra mostra ícones. */
  icon?: LucideIcon
  disabled?: boolean
  onSelect?: () => void
}

export type ActionBarDivider = { divider: true }

export type ActionBarItem = ActionBarButton | ActionBarDivider

const isDivider = (item: ActionBarItem): item is ActionBarDivider => 'divider' in item

type ActionBarProps = {
  /** Dá nome à barra de ferramentas. Obrigatório. */
  'aria-label': string
  items: ActionBarItem[]
  /** `icon` mostra só ícones. `text` mostra só texto. Nunca os dois: o conteúdo é de um tipo só. */
  display?: 'icon' | 'text'
  size?: 'sm' | 'md' | 'lg'
  /** Nome do botão que abre o menu de excesso. */
  moreLabel?: string
}

/**
 * Uma fileira de botões de ação, com divisores opcionais. Os que não cabem vão para um menu "…".
 * É uma barra de ferramentas (`role="toolbar"`): uma parada de Tab, setas para andar entre os botões.
 */
export function ActionBar({ 'aria-label': ariaLabel, items, display = 'icon', size = 'md', moreLabel = 'More actions' }: ActionBarProps) {
  const uid = useId()
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const menuItems = useRef<(HTMLButtonElement | null)[]>([])
  const widths = useRef<number[]>([])
  const [fit, setFit] = useState(items.length)
  const [focusId, setFocusId] = useState('0')
  const [open, setOpen] = useState(false)
  const [menuActive, setMenuActive] = useState(0)

  // Mede cada item enquanto todos estão visíveis, e decide quantos cabem.
  const measure = useCallback(() => {
    const element = root.current
    if (!element) return
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0
    const available = element.clientWidth
    const all = widths.current
    const total = all.reduce((sum, width, index) => sum + width + (index ? gap : 0), 0)
    if (total <= available) {
      setFit(all.length)
      return
    }
    const more = trigger.current?.offsetWidth ?? 0
    let used = more
    let count = 0
    for (const width of all) {
      if (used + gap + width > available) break
      used += gap + width
      count += 1
    }
    setFit(count)
  }, [])

  useLayoutEffect(() => {
    const element = root.current
    if (!element) return
    widths.current = [...element.querySelectorAll<HTMLElement>('[data-action-bar-entry]')].map((node) => node.offsetWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [items, display, size, measure])

  const overflowed = items.slice(fit)
  const overflowButtons = overflowed.filter((item): item is ActionBarButton => !isDivider(item))
  const hasOverflow = overflowButtons.length > 0

  // A única parada de Tab: o último botão com foco, ou o primeiro visível.
  const visibleIds = items.slice(0, fit).flatMap((item, index) => (isDivider(item) ? [] : [String(index)]))
  if (hasOverflow) visibleIds.push('more')
  const stop = visibleIds.includes(focusId) ? focusId : visibleIds[0]

  const focusables = () => [...(root.current?.querySelectorAll<HTMLElement>('[data-action-bar-stop]') ?? [])]

  const onBarKeyDown = (event: KeyboardEvent) => {
    const keys: Record<string, (index: number, count: number) => number> = {
      ArrowRight: (index, count) => (index + 1) % count,
      ArrowLeft: (index, count) => (index - 1 + count) % count,
      Home: () => 0,
      End: (_, count) => count - 1,
    }
    const move = keys[event.key]
    if (!move || open) return
    const list = focusables()
    const index = list.indexOf(document.activeElement as HTMLElement)
    if (index < 0) return
    event.preventDefault()
    list[move(index, list.length)]?.focus()
  }

  useClickOutside(root, open, () => setOpen(false))

  const closeMenu = (returnFocus: boolean) => {
    setOpen(false)
    if (returnFocus) trigger.current?.focus()
  }

  const openMenuAt = (index: number) => {
    setMenuActive(index)
    setOpen(true)
    requestAnimationFrame(() => menuItems.current[index]?.focus())
  }

  const goTo = (index: number) => {
    setMenuActive(index)
    menuItems.current[index]?.focus()
  }

  const onTriggerKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      openMenuAt(0)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      openMenuAt(overflowButtons.length - 1)
    }
  }

  const onMenuKeyDown = (event: KeyboardEvent) => {
    const last = overflowButtons.length - 1
    const keys: Record<string, number> = {
      ArrowDown: menuActive === last ? 0 : menuActive + 1,
      ArrowUp: menuActive === 0 ? last : menuActive - 1,
      Home: 0,
      End: last,
    }
    if (event.key in keys) {
      event.preventDefault()
      event.stopPropagation()
      goTo(keys[event.key])
    } else if (event.key === 'Escape') {
      event.preventDefault()
      closeMenu(true)
    } else if (event.key === 'Tab') {
      setOpen(false)
    }
  }

  const listId = `${uid}-menu`
  const triggerId = `${uid}-more`

  return (
    <div
      ref={root}
      role="toolbar"
      aria-label={ariaLabel}
      className={`action-bar action-bar--${size}`}
      onKeyDown={onBarKeyDown}
    >
      {items.map((item, index) => {
        const hidden = index >= fit
        if (isDivider(item)) {
          return <span key={`divider-${index}`} data-action-bar-entry className="action-bar__divider" role="separator" aria-orientation="vertical" hidden={hidden} />
        }
        const id = String(index)
        return (
          <span key={item.label} data-action-bar-entry className="action-bar__entry" hidden={hidden}>
            <Button
              data-action-bar-stop
              variant="ghost"
              size={size}
              icon={display === 'icon' ? item.icon : undefined}
              iconOnly={display === 'icon'}
              className="action-bar__button"
              title={display === 'icon' ? item.label : undefined}
              tabIndex={id === stop ? 0 : -1}
              aria-disabled={item.disabled || undefined}
              onFocus={() => setFocusId(id)}
              onClick={() => {
                if (!item.disabled) item.onSelect?.()
              }}
            >
              {item.label}
            </Button>
          </span>
        )
      })}

      <span className="action-bar__more" hidden={!hasOverflow}>
        <Button
          ref={trigger}
          id={triggerId}
          data-action-bar-stop
          variant="ghost"
          size={size}
          icon={Ellipsis}
          iconOnly
          className="action-bar__button"
          title={moreLabel}
          tabIndex={stop === 'more' ? 0 : -1}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={listId}
          onFocus={() => setFocusId('more')}
          onClick={() => (open ? setOpen(false) : openMenuAt(0))}
          onKeyDown={onTriggerKeyDown}
        >
          {moreLabel}
        </Button>
        <div id={listId} className="action-bar__list" role="menu" aria-labelledby={triggerId} hidden={!open} onKeyDown={onMenuKeyDown}>
          {overflowed.map((item, index) => {
            if (isDivider(item)) {
              // Um divisor no começo ou no fim do menu não separa nada.
              const before = overflowed.slice(0, index).some((other) => !isDivider(other))
              const after = overflowed.slice(index + 1).some((other) => !isDivider(other))
              return before && after ? <div key={`divider-${index}`} className="action-bar__rule" role="separator" /> : null
            }
            const position = overflowed.slice(0, index).filter((other) => !isDivider(other)).length
            const Icon = display === 'icon' ? item.icon : undefined
            return (
              <button
                key={item.label}
                ref={(element) => {
                  menuItems.current[position] = element
                }}
                type="button"
                role="menuitem"
                tabIndex={position === menuActive ? 0 : -1}
                aria-disabled={item.disabled || undefined}
                className="action-bar__item"
                onMouseMove={() => setMenuActive(position)}
                onClick={() => {
                  if (item.disabled) return
                  item.onSelect?.()
                  closeMenu(true)
                }}
              >
                {Icon && <Icon className="action-bar__item-icon" aria-hidden="true" />}
                {item.label}
              </button>
            )
          })}
        </div>
      </span>
    </div>
  )
}
