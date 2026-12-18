import { useEffect, useEffectEvent } from 'react'

/**
 * Chama `callback` a cada `delay` ms, e para quando o componente sai da tela. Com `delay` `null`, fica pausado. A função
 * pode ser escrita em linha: trocá-la não reinicia a contagem. Mudar o `delay` reinicia.
 */
export function useInterval(callback: () => void, delay: number | null) {
  const tick = useEffectEvent(callback)

  useEffect(() => {
    if (delay === null) return
    const id = window.setInterval(() => tick(), delay)
    return () => window.clearInterval(id)
  }, [delay])
}
