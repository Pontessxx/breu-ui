import { useEffect, useState, type RefObject } from 'react'

export type InViewOptions = {
  /** O elemento que rola e serve de janela. Sem ele, vale a janela do navegador. */
  root?: RefObject<Element | null>
  /** Aumenta ou diminui a janela, como no CSS: `'0px 0px -20% 0px'`. */
  rootMargin?: string
  /** Quanto do elemento precisa aparecer, de 0 a 1. O padrão é qualquer pedaço. */
  threshold?: number
  /** Depois de aparecer uma vez, fica `true` e para de observar. Serve para animar a entrada ou carregar uma vez. */
  once?: boolean
}

/** Verdadeiro enquanto o elemento de `ref` está visível dentro da janela (ou do `root`). */
export function useInView(ref: RefObject<Element | null>, { root, rootMargin, threshold = 0, once = false }: InViewOptions = {}) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[entries.length - 1].isIntersecting
        setInView((current) => (once && current ? true : visible))
        if (once && visible) observer.disconnect()
      },
      { root: root?.current ?? null, rootMargin, threshold },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, root, rootMargin, threshold, once])

  return inView
}
