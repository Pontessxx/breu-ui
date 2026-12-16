import { createContext } from 'react'

/** O que o `NavList` entrega às partes: o id do título que nomeia a navegação e o nível dos títulos dos grupos. */
export type NavListValue = {
  headingId: string
  groupLevel: 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

export const NavListContext = createContext<NavListValue | null>(null)
