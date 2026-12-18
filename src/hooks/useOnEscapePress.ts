import { useEffect, useEffectEvent } from 'react'

/**
 * Chama `onEscape` quando alguém aperta Esc, enquanto `enabled` for verdadeiro. Ignora o Esc que outro código já tratou
 * (`event.defaultPrevented`). A função pode ser escrita em linha: trocar de função não refaz o listener.
 */
export function useOnEscapePress(onEscape: (event: KeyboardEvent) => void, enabled = true) {
  const handle = useEffectEvent(onEscape)

  useEffect(() => {
    if (!enabled) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) handle(event)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [enabled])
}
