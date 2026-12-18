import { useMediaQuery } from './useMediaQuery.ts'

/** Verdadeiro quando a pessoa pediu menos movimento no sistema. Acompanha a mudança. Use para trocar animação por um corte seco. */
export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
