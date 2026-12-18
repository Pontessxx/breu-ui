import { useEffect, useEffectEvent, type RefObject } from 'react'

/**
 * Chama `onResize` com a medida nova sempre que o elemento de `ref` muda de tamanho. Chama também uma vez ao começar a
 * observar, com o tamanho de agora. A função pode ser escrita em linha.
 */
export function useResizeObserver(ref: RefObject<Element | null>, onResize: (entry: ResizeObserverEntry) => void) {
  const handle = useEffectEvent(onResize)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new ResizeObserver((entries) => handle(entries[entries.length - 1]))
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])
}
