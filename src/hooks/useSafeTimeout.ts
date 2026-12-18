import { useCallback, useEffect, useRef } from 'react'

/**
 * `setTimeout` que se limpa sozinho: os temporizadores que ainda esperam são cancelados quando o componente sai da tela,
 * então nenhum deles mexe em estado de um componente que já não existe. As duas funções têm identidade estável.
 */
export function useSafeTimeout() {
  const pending = useRef(new Set<number>())

  useEffect(() => {
    const timers = pending.current
    return () => {
      timers.forEach((id) => window.clearTimeout(id))
      timers.clear()
    }
  }, [])

  const setSafeTimeout = useCallback((callback: () => void, delay?: number) => {
    const id = window.setTimeout(() => {
      pending.current.delete(id)
      callback()
    }, delay)
    pending.current.add(id)
    return id
  }, [])

  const clearSafeTimeout = useCallback((id: number | undefined) => {
    if (id === undefined) return
    window.clearTimeout(id)
    pending.current.delete(id)
  }, [])

  return { setSafeTimeout, clearSafeTimeout }
}
