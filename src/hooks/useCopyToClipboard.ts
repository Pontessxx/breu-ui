import { useCallback, useRef, useState } from 'react'
import { useSafeTimeout } from './useSafeTimeout.ts'

/**
 * Copia um texto para a área de transferência e diz como foi. `copied` e `error` voltam a `false` sozinhos, depois de
 * `resetAfter` ms. `copy` nunca lança: a cópia pode falhar (o navegador nega a permissão, ou a página não é segura), e
 * quem chama decide como avisar. Devolve `true` se copiou.
 */
export function useCopyToClipboard({ resetAfter = 1500 }: { resetAfter?: number } = {}) {
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState(false)
  const { setSafeTimeout, clearSafeTimeout } = useSafeTimeout()
  const timer = useRef<number | undefined>(undefined)

  const copy = useCallback(
    async (text: string) => {
      clearSafeTimeout(timer.current)
      let ok = true
      try {
        await navigator.clipboard.writeText(text)
      } catch {
        ok = false
      }
      setCopied(ok)
      setError(!ok)
      timer.current = setSafeTimeout(() => {
        setCopied(false)
        setError(false)
      }, resetAfter)
      return ok
    },
    [resetAfter, setSafeTimeout, clearSafeTimeout],
  )

  return { copy, copied, error }
}
