import { useEffect, useEffectEvent, type RefObject } from 'react'

type Refs = RefObject<HTMLElement | null> | RefObject<HTMLElement | null>[]

/**
 * Chama `onOutside` quando alguém clica fora do elemento, enquanto `active` for verdadeiro. Com uma lista de refs, fora
 * de todos eles: um campo e a lista dele, que é desenhada em outro lugar da página. A função pode ser escrita em linha:
 * trocar de função não refaz o listener.
 */
export function useClickOutside(refs: Refs, active: boolean, onOutside: () => void) {
  const handleOutside = useEffectEvent(onOutside)
  const inside = useEffectEvent((target: Node) => (Array.isArray(refs) ? refs : [refs]).some((ref) => ref.current?.contains(target)))

  useEffect(() => {
    if (!active) return
    const handle = (event: PointerEvent) => {
      if (!inside(event.target as Node)) handleOutside()
    }
    document.addEventListener('pointerdown', handle)
    return () => document.removeEventListener('pointerdown', handle)
  }, [active])
}
