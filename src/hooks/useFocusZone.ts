import { useEffect, type RefObject } from 'react'

export type FocusZoneOptions = {
  /** Quais setas andam: `horizontal` (esquerda e direita), `vertical` (cima e baixo) ou `both`. O padrão é `both`. */
  direction?: 'horizontal' | 'vertical' | 'both'
  /** Do último volta ao primeiro, e ao contrário. O padrão é `true`. */
  wrap?: boolean
  /** Quais elementos são os itens. O padrão são botões, links, e o que tem `role` de item, aba ou opção. */
  itemSelector?: string
  /** Desliga a zona. O padrão é ligado. */
  enabled?: boolean
}

const DEFAULT_ITEMS = 'button, a[href], [role="menuitem"], [role="menuitemradio"], [role="menuitemcheckbox"], [role="tab"], [role="option"], [role="radio"]'
const typing = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))

/**
 * Faz de um grupo de itens uma parada só do Tab, e anda entre eles com as setas, Home e End (o "roving tabindex"). O item
 * ativo é o último focado; no começo, o marcado (`aria-selected`, `aria-checked`, `aria-current`) ou o primeiro. Itens
 * desativados e escondidos são pulados. A lista é lida de novo a cada renderização de quem usa o hook.
 */
export function useFocusZone(
  ref: RefObject<HTMLElement | null>,
  { direction = 'both', wrap = true, itemSelector = DEFAULT_ITEMS, enabled = true }: FocusZoneOptions = {},
) {
  // Sem lista de dependências de propósito: os itens podem ter mudado a cada renderização.
  useEffect(() => {
    const zone = ref.current
    if (!zone || !enabled) return
    const items = () =>
      [...zone.querySelectorAll<HTMLElement>(itemSelector)].filter(
        (item) => !item.hasAttribute('disabled') && item.getAttribute('aria-disabled') !== 'true' && !item.closest('[hidden]'),
      )
    const activate = (active: HTMLElement | undefined) => items().forEach((item) => item.setAttribute('tabindex', item === active ? '0' : '-1'))

    const list = items()
    const current = list.find((item) => item.dataset.zoneActive === 'true')
    const marked = list.find((item) => /^(true|page|step|location)$/.test(item.getAttribute('aria-selected') ?? item.getAttribute('aria-checked') ?? item.getAttribute('aria-current') ?? ''))
    const active = list.find((item) => item === document.activeElement) ?? current ?? marked ?? list[0]
    list.forEach((item) => delete item.dataset.zoneActive)
    if (active) active.dataset.zoneActive = 'true'
    activate(active)

    const onFocusIn = (event: FocusEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>(itemSelector)
      if (!target || !zone.contains(target)) return
      items().forEach((item) => delete item.dataset.zoneActive)
      target.dataset.zoneActive = 'true'
      activate(target)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || typing(event.target)) return
      const rtl = getComputedStyle(zone).direction === 'rtl'
      const next = direction !== 'vertical' && event.key === (rtl ? 'ArrowLeft' : 'ArrowRight') ? 1
        : direction !== 'vertical' && event.key === (rtl ? 'ArrowRight' : 'ArrowLeft') ? -1
        : direction !== 'horizontal' && event.key === 'ArrowDown' ? 1
        : direction !== 'horizontal' && event.key === 'ArrowUp' ? -1
        : 0
      const edge = event.key === 'Home' ? 0 : event.key === 'End' ? -1 : undefined
      if (!next && edge === undefined) return
      const all = items()
      const index = all.findIndex((item) => item === (event.target as HTMLElement).closest(itemSelector))
      if (index === -1 || all.length === 0) return
      let target: number
      if (edge !== undefined) target = edge === 0 ? 0 : all.length - 1
      else if (wrap) target = (index + next + all.length) % all.length
      else target = Math.min(Math.max(index + next, 0), all.length - 1)
      event.preventDefault()
      all[target].focus()
    }
    zone.addEventListener('focusin', onFocusIn)
    zone.addEventListener('keydown', onKeyDown)
    return () => {
      zone.removeEventListener('focusin', onFocusIn)
      zone.removeEventListener('keydown', onKeyDown)
    }
  })
}
