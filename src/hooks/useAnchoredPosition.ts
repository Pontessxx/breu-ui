import { useLayoutEffect, useState, type RefObject } from 'react'

export type OverlaySide =
  | 'inside-top'
  | 'inside-bottom'
  | 'inside-left'
  | 'inside-right'
  | 'inside-center'
  | 'outside-top'
  | 'outside-bottom'
  | 'outside-left'
  | 'outside-right'

export type OverlayAlign = 'start' | 'center' | 'end'

export type AnchoredPositionOptions = {
  side: OverlaySide
  align: OverlayAlign
  /** Distância, em rem, entre a borda da âncora e o elemento flutuante. */
  anchorOffset: number
  /** Deslocamento, em rem, a partir da borda de alinhamento, para dentro. */
  alignmentOffset: number
}

export type AnchoredPosition = {
  /** Coordenadas da janela, em pixels medidos: o elemento flutuante usa `position: fixed`. */
  top: number
  left: number
  /** O lado realmente usado, que pode ser o oposto do pedido se faltou espaço. */
  side: OverlaySide
}

/** O que `useAnchoredPosition` devolve: a posição, em que camada ela vale e a largura da âncora. */
export type AnchoredPlacement = AnchoredPosition & {
  /** `true`: a âncora está numa camada presa e `top`/`left` são da janela (`position: fixed`). `false`: são do documento. */
  pinned: boolean
  /** A largura da âncora, em pixels: para uma lista que tem, no mínimo, a largura do campo que a abre. */
  anchorWidth: number
}

const OPPOSITE: Partial<Record<OverlaySide, OverlaySide>> = {
  'outside-top': 'outside-bottom',
  'outside-bottom': 'outside-top',
  'outside-left': 'outside-right',
  'outside-right': 'outside-left',
}

type Size = { width: number; height: number }

/** Onde o elemento flutuante fica para um lado, sem olhar a janela. Medidas em pixels, vindas do navegador. */
function place(anchor: DOMRect, size: Size, side: OverlaySide, align: OverlayAlign, offset: number, alignOffset: number) {
  // Posição ao longo do eixo que não é o do lado: start/center/end da âncora, empurrado para dentro.
  const horizontal = () => {
    if (align === 'start') return anchor.left + alignOffset
    if (align === 'end') return anchor.right - size.width - alignOffset
    return anchor.left + (anchor.width - size.width) / 2 + alignOffset
  }
  const vertical = () => {
    if (align === 'start') return anchor.top + alignOffset
    if (align === 'end') return anchor.bottom - size.height - alignOffset
    return anchor.top + (anchor.height - size.height) / 2 + alignOffset
  }
  switch (side) {
    case 'outside-bottom':
      return { top: anchor.bottom + offset, left: horizontal() }
    case 'outside-top':
      return { top: anchor.top - size.height - offset, left: horizontal() }
    case 'outside-right':
      return { top: vertical(), left: anchor.right + offset }
    case 'outside-left':
      return { top: vertical(), left: anchor.left - size.width - offset }
    case 'inside-top':
      return { top: anchor.top + offset, left: horizontal() }
    case 'inside-bottom':
      return { top: anchor.bottom - size.height - offset, left: horizontal() }
    case 'inside-left':
      return { top: vertical(), left: anchor.left + offset }
    case 'inside-right':
      return { top: vertical(), left: anchor.right - size.width - offset }
    case 'inside-center':
      return {
        top: anchor.top + (anchor.height - size.height) / 2,
        left: anchor.left + (anchor.width - size.width) / 2,
      }
  }
}

/** Quanto do elemento fica fora da janela, no eixo principal do lado. Zero quando cabe. */
function overflowOf(side: OverlaySide, top: number, left: number, size: Size, viewport: Size, margin: number) {
  if (side === 'outside-bottom') return Math.max(0, top + size.height - (viewport.height - margin))
  if (side === 'outside-top') return Math.max(0, margin - top)
  if (side === 'outside-right') return Math.max(0, left + size.width - (viewport.width - margin))
  if (side === 'outside-left') return Math.max(0, margin - left)
  return 0
}

/**
 * Calcula a posição de um elemento flutuante junto a uma âncora. Se o lado pedido não cabe na janela e o oposto
 * cabe melhor, inverte. No eixo cruzado, o elemento é empurrado para dentro da janela.
 * Tudo em pixels medidos pelo navegador, porque a janela e a âncora só existem em tempo de execução.
 */
export function computePosition(anchor: DOMRect, size: Size, viewport: Size, options: AnchoredPositionOptions, rem: number): AnchoredPosition {
  const margin = rem * 0.5
  const offset = options.anchorOffset * rem
  const alignOffset = options.alignmentOffset * rem
  const attempt = (side: OverlaySide) => ({ side, ...place(anchor, size, side, options.align, offset, alignOffset) })

  let chosen = attempt(options.side)
  const opposite = OPPOSITE[options.side]
  if (opposite && overflowOf(chosen.side, chosen.top, chosen.left, size, viewport, margin) > 0) {
    const flipped = attempt(opposite)
    const before = overflowOf(chosen.side, chosen.top, chosen.left, size, viewport, margin)
    const after = overflowOf(flipped.side, flipped.top, flipped.left, size, viewport, margin)
    if (after < before) chosen = flipped
  }

  const maxLeft = Math.max(margin, viewport.width - size.width - margin)
  const maxTop = Math.max(margin, viewport.height - size.height - margin)
  // Só segura dentro da janela enquanto a âncora aparece. Quando ela rola para fora, o elemento vai junto: preso na
  // borda, ficaria solto na tela, sem a âncora que o explica.
  const visible = anchor.bottom > 0 && anchor.top < viewport.height && anchor.right > 0 && anchor.left < viewport.width
  return {
    side: chosen.side,
    left: Math.round(visible ? Math.min(Math.max(chosen.left, margin), maxLeft) : chosen.left),
    top: Math.round(visible ? Math.min(Math.max(chosen.top, margin), maxTop) : chosen.top),
  }
}

const remSize = () => Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16

/** A âncora está numa camada que não rola com a página (cabeçalho preso, diálogo)? */
function isPinned(element: HTMLElement) {
  for (let node: HTMLElement | null = element; node && node !== document.body; node = node.parentElement) {
    const { position } = getComputedStyle(node)
    if (position === 'fixed' || position === 'sticky') return true
  }
  return false
}

/**
 * Mantém a posição de `floatingRef` junto a `anchorRef` enquanto `enabled`: mede na hora (antes de pintar) e de novo
 * quando a janela muda, um container rola ou o tamanho de um dos dois muda. Devolve `null` até a primeira medida.
 *
 * Se a âncora rola com a página, `pinned` é `false` e `top`/`left` são medidas do documento: o elemento vai com
 * `position: absolute` e rola junto, sem flutuar na tela. Numa camada presa (`pinned`), são medidas da janela.
 */
export function useAnchoredPosition(
  anchorRef: RefObject<HTMLElement | null>,
  floatingRef: RefObject<HTMLElement | null>,
  enabled: boolean,
  options: AnchoredPositionOptions,
) {
  const [position, setPosition] = useState<AnchoredPlacement | null>(null)
  const { side, align, anchorOffset, alignmentOffset } = options

  useLayoutEffect(() => {
    if (!enabled) return
    const update = () => {
      const anchor = anchorRef.current
      const floating = floatingRef.current
      if (!anchor || !floating) return
      const pinned = isPinned(anchor)
      const measured = computePosition(
        anchor.getBoundingClientRect(),
        { width: floating.offsetWidth, height: floating.offsetHeight },
        { width: document.documentElement.clientWidth, height: document.documentElement.clientHeight },
        { side, align, anchorOffset, alignmentOffset },
        remSize(),
      )
      const next: AnchoredPlacement = {
        side: measured.side,
        top: measured.top + (pinned ? 0 : Math.round(window.scrollY)),
        left: measured.left + (pinned ? 0 : Math.round(window.scrollX)),
        pinned,
        anchorWidth: Math.round(anchor.getBoundingClientRect().width),
      }
      setPosition((current) =>
        current && current.top === next.top && current.left === next.left && current.side === next.side && current.pinned === next.pinned && current.anchorWidth === next.anchorWidth
          ? current
          : next,
      )
    }
    // A rolagem da própria página não mede de novo: o elemento já rola junto, e medir o faria pular de lado.
    const onScroll = (event: Event) => {
      if (event.target !== document) update()
    }
    update()
    window.addEventListener('resize', update)
    window.addEventListener('scroll', onScroll, { capture: true, passive: true })
    const observer = new ResizeObserver(update)
    if (anchorRef.current) observer.observe(anchorRef.current)
    if (floatingRef.current) observer.observe(floatingRef.current)
    // A página mexendo (fonte que termina de carregar, escala do texto) move a âncora sem mudar o tamanho dela.
    observer.observe(document.body)
    let active = true
    void document.fonts?.ready.then(() => active && update())
    return () => {
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', onScroll, { capture: true })
      active = false
      observer.disconnect()
    }
  }, [enabled, anchorRef, floatingRef, side, align, anchorOffset, alignmentOffset])

  return enabled ? position : null
}
