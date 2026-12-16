import { createContext, useContext } from 'react'

export type DialogContextValue = {
  titleId: string
  subtitleId: string
  bodyId: string
  /** Fecha pelo botão X do cabeçalho. */
  close: () => void
  /** Título e subtítulo avisam quando existem, para o diálogo se ligar a eles. */
  registerSubtitle: (present: boolean) => void
}

export const DialogContext = createContext<DialogContextValue | null>(null)

export function useDialog() {
  const context = useContext(DialogContext)
  if (!context) throw new Error('Dialog.Header, Title, Subtitle, Body e Footer precisam estar dentro de um Dialog.')
  return context
}
