import { createContext, type KeyboardEvent, type MouseEvent } from 'react'

export type SelectEvent = MouseEvent<HTMLButtonElement> | KeyboardEvent<HTMLButtonElement>

export type ListContextValue = {
  role?: 'menu' | 'listbox'
  /** `single`: um item marcado por vez. `multiple`: vários. Os itens viram `menuitemradio` e `menuitemcheckbox`. */
  selectionVariant?: 'single' | 'multiple'
  /** O contêiner (um ActionMenu) fica sabendo da escolha, para fechar. `keepOpen`: a lista pede para continuar aberta. */
  onItemSelect?: (event: SelectEvent, keepOpen: boolean) => void
}

export const ActionListContext = createContext<ListContextValue>({})
