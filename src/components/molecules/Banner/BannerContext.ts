import { createContext } from 'react'

export const BannerContext = createContext<{ titleId: string; hideTitle: boolean } | null>(null)
