import { useCallback, useId, useState } from 'react'

export type DisclosureOptions = {
  /** Aberto no começo, quando o estado é do próprio hook. O padrão é fechado. */
  defaultOpen?: boolean
  /** Passe para controlar o estado de fora. Aí o hook não guarda estado: só pede a mudança em `onOpenChange`. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

/**
 * O estado de uma área que abre e fecha, com as props de acessibilidade que ligam o botão ao conteúdo.
 * Espalhe `triggerProps` no botão e `contentProps` no conteúdo: o botão leva `aria-expanded` e `aria-controls`, e o
 * conteúdo fechado leva `hidden`. Funciona solto ou controlado, como um `input`.
 */
export function useDisclosure({ defaultOpen = false, open: controlled, onOpenChange }: DisclosureOptions = {}) {
  const [internal, setInternal] = useState(defaultOpen)
  const id = useId()
  const open = controlled ?? internal

  const setOpen = useCallback(
    (next: boolean) => {
      if (controlled === undefined) setInternal(next)
      onOpenChange?.(next)
    },
    [controlled, onOpenChange],
  )
  const toggle = useCallback(() => setOpen(!open), [setOpen, open])
  const show = useCallback(() => setOpen(true), [setOpen])
  const hide = useCallback(() => setOpen(false), [setOpen])

  return {
    open,
    setOpen,
    toggle,
    show,
    hide,
    triggerProps: { 'aria-expanded': open, 'aria-controls': id, onClick: toggle },
    contentProps: { id, hidden: !open },
  }
}
