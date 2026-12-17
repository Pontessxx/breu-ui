import { createContext, type ReactElement } from 'react'

export type ToastApi = {
  /** Mostra um `<Toast>` e devolve o id dele. Passando do limite, ele espera na fila. */
  show: (toast: ReactElement) => string
  /** Troca o conteúdo de um toast aberto, como de "enviando" para "enviado". O tempo recomeça. */
  update: (id: string, toast: ReactElement) => void
  /** Fecha um toast. Sem id, fecha todos. */
  dismiss: (id?: string) => void
}

export const ToastContext = createContext<ToastApi | null>(null)

/** O que o `ToastProvider` entrega a cada toast da pilha. Fora dela (um toast parado numa página) é `null`. */
export type ToastItem = {
  paused: boolean
  /** O padrão do `ToastProvider`. */
  showProgressBar: boolean
  /** Sobe a cada `update`. */
  version: number
  dismiss: () => void
  announce: (message: string, assertive: boolean) => void
}

export const ToastItemContext = createContext<ToastItem | null>(null)
