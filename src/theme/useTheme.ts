import { useSyncExternalStore } from 'react'
import { getTheme, subscribeTheme } from './theme.ts'

/** O modo de agora, `'light'` ou `'dark'`. A tela refaz sozinha quando o modo muda, venha a mudança de onde vier. */
export const useTheme = () => useSyncExternalStore(subscribeTheme, getTheme)
