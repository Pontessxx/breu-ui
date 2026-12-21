import { createContext, useContext, type RefObject } from 'react'

export type AutocompleteContextValue = {
  /** O texto do campo. */
  text: string
  setText: (text: string) => void
  open: boolean
  setOpen: (open: boolean) => void
  /** O índice da sugestão destacada. */
  active: number
  setActive: (index: number) => void
  /** Quantas sugestões o menu mostra, e se há algo para mostrar (sugestões, carregando ou aviso de vazio). */
  panel: { count: number; visible: boolean }
  setPanel: (panel: { count: number; visible: boolean }) => void
  /** O menu entrega a ação de escolher a sugestão ativa; o campo a chama no Enter. */
  chooseRef: { current: ((index: number) => void) | null }
  /** A caixa do Autocomplete: a lista se alinha a ela e tem, no mínimo, a largura dela. */
  rootRef: RefObject<HTMLSpanElement | null>
  /** A lista aberta, desenhada no fim da página. */
  listRef: RefObject<HTMLDivElement | null>
  listId: string
  optionId: (index: number) => string
}

export const AutocompleteContext = createContext<AutocompleteContextValue | null>(null)

export function useAutocomplete() {
  const context = useContext(AutocompleteContext)
  if (!context) throw new Error('Autocomplete.Input, Overlay e Menu precisam estar dentro de um Autocomplete.')
  return context
}
