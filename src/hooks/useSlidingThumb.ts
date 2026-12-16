import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'

/**
 * Um destaque que desliza até o elemento ativo de um grupo (opção escolhida, página atual).
 * Mede o elemento que combina com `selector` e entrega as variáveis --thumb-x, --thumb-y, --thumb-w e --thumb-h, em rem.
 * `key` muda quando a escolha muda, para medir de novo.
 */
export function useSlidingThumb<T extends HTMLElement>(selector: string, key: string | number) {
  const ref = useRef<T>(null)
  const [thumb, setThumb] = useState<{ x: number; y: number; width: number; height: number } | null>(null)
  const [ready, setReady] = useState(false)

  // Refaz a medida se o tamanho mudar, por exemplo quando a fonte termina de carregar.
  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const measure = () => {
      const active = element.querySelector<HTMLElement>(selector)
      if (active && active.offsetWidth > 0) setThumb({ x: active.offsetLeft, y: active.offsetTop, width: active.offsetWidth, height: active.offsetHeight })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [selector, key])

  // A primeira medida não anima: o destaque já nasce no lugar certo.
  useLayoutEffect(() => {
    if (!thumb || ready) return
    const frame = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(frame)
  }, [thumb, ready])

  // A medida vem do navegador em pixels. Convertida, o CSS só vê rem.
  const rem = typeof document === 'undefined' ? 16 : Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
  const style = thumb
    ? ({ '--thumb-x': `${thumb.x / rem}rem`,
        '--thumb-y': `${thumb.y / rem}rem`,
        '--thumb-w': `${thumb.width / rem}rem`,
        '--thumb-h': `${thumb.height / rem}rem`,
      } as CSSProperties)
    : undefined

  return { ref, style, measured: thumb !== null, ready }
}
