import { useEffect, useEffectEvent, type RefObject } from 'react'

/**
 * Chama `onOutside` quando alguém clica fora do elemento, enquanto `active` for verdadeiro. A função pode ser escrita
 * em linha: trocar de função não refaz o listener.
 */
export function useClickOutside(ref: RefObject<HTMLElement | null>, active: boolean, onOutside: () => void) {
  const handleOutside = useEffectEvent(onOutside)

  useEffect(() => {
    if (!active) return
    const handle = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) handleOutside()
    }
    document.addEventListener('pointerdown', handle)
    return () => document.removeEventListener('pointerdown', handle)
  }, [ref, active])
}
