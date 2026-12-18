import { useEffect, useEffectEvent, type RefObject } from 'react'
import { getTabbables } from './useOverlayBehavior.ts'

export type FocusTrapOptions = {
  /** Liga e desliga a armadilha. Ao ligar, o foco entra; ao desligar, ele volta. O padrão é ligada. */
  enabled?: boolean
  /** Quem recebe o foco ao ligar. O padrão é o primeiro elemento que o Tab alcança. */
  initialFocusRef?: RefObject<HTMLElement | null>
  /** Quem recebe o foco ao desligar. O padrão é quem tinha o foco antes de ligar. */
  returnFocusRef?: RefObject<HTMLElement | null>
  /** Devolve o foco ao desligar. Passe `false` para cuidar dele você mesmo. O padrão é `true`. */
  restoreFocus?: boolean
}

/**
 * Prende o foco dentro de um elemento: o Tab e o Shift+Tab giram nele, e um foco que escape (um clique fora, um script)
 * é trazido de volta. O foco entra ao ligar e volta ao desligar. Sem nada focável dentro, o foco fica no próprio elemento,
 * que então precisa de `tabIndex={-1}`.
 */
export function useFocusTrap(ref: RefObject<HTMLElement | null>, options: FocusTrapOptions = {}) {
  const { enabled = true } = options
  const targets = useEffectEvent(() => ({
    initial: options.initialFocusRef,
    back: options.returnFocusRef,
    restore: options.restoreFocus ?? true,
  }))

  useEffect(() => {
    const element = ref.current
    if (!enabled || !element) return
    const before = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const { initial } = targets()
    const first = initial?.current ?? getTabbables(element)[0] ?? element
    first.focus({ preventScroll: true })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      const items = getTabbables(element)
      if (items.length === 0) {
        event.preventDefault()
        element.focus()
        return
      }
      const start = items[0]
      const end = items[items.length - 1]
      const active = document.activeElement
      if (event.shiftKey && (active === start || active === element)) {
        event.preventDefault()
        end.focus()
      } else if (!event.shiftKey && active === end) {
        event.preventDefault()
        start.focus()
      } else if (!element.contains(active)) {
        event.preventDefault()
        start.focus()
      }
    }
    // Um clique ou um script que leve o foco para fora traz o foco de volta. Uma camada aberta por cima fica em paz.
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as Node
      if (element.contains(target)) return
      if (target instanceof HTMLElement && target.closest('[data-overlay-layer]')) return
      ;(getTabbables(element)[0] ?? element).focus()
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('focusin', onFocusIn)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('focusin', onFocusIn)
      const { back, restore } = targets()
      if (!restore) return
      const destination = back?.current ?? before
      if (destination?.isConnected) destination.focus({ preventScroll: true })
    }
  }, [ref, enabled])
}
