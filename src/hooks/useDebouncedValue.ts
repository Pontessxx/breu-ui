import { useEffect, useState } from 'react'

/**
 * O valor de `value`, atrasado: só muda depois de `delay` ms sem mudar. Serve para não buscar a cada letra digitada.
 * A primeira renderização já devolve o valor, sem espera.
 */
export function useDebouncedValue<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delay)
    return () => window.clearTimeout(timer)
  }, [value, delay])

  return debounced
}
