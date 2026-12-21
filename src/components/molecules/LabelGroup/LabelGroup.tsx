import { X } from 'lucide-react'
import { useLayoutEffect, useRef, useState, type ElementType, type HTMLAttributes, type ReactNode } from 'react'
import { IconButton } from '../../atoms/IconButton/IconButton.tsx'
import { AnchoredOverlay } from '../AnchoredOverlay/AnchoredOverlay.tsx'
import { flattenChildren } from '../../../utils/children.ts'
import { watchItemWidths } from '../../../utils/watchItemWidths.ts'
import './LabelGroup.scss'

type LabelGroupProps = HTMLAttributes<HTMLElement> & {
  /** `Label` or `Token`. */
  children: ReactNode
  /** How many are shown: a number, `'auto'` (as many as fit) or, with nothing, all of them. */
  visibleChildCount?: number | 'auto'
  /** Where the hidden ones appear: in a surface on top, or in the list itself. */
  overflowStyle?: 'overlay' | 'inline'
  /** `ul` by default. With another element, the items are no longer `li`. */
  as?: ElementType
}

/** A set of related labels. What does not fit goes behind a "+N" button. */
export function LabelGroup({ children, visibleChildCount, overflowStyle = 'overlay', as: Element = 'ul', className = '', ...props }: LabelGroupProps) {
  const items = flattenChildren(children)
  const Item = Element === 'ul' || Element === 'ol' ? 'li' : 'span'
  const root = useRef<HTMLElement>(null)
  const [fits, setFits] = useState(items.length)
  const [open, setOpen] = useState(false)

  const auto = visibleChildCount === 'auto'
  const count = auto ? fits : Math.min(visibleChildCount ?? items.length, items.length)
  const hidden = items.length - count
  const expanded = open && overflowStyle === 'inline'

  // Em `auto`, a cada mudança de tamanho tenta de novo com todos à vista e só então esconde o que não cabe, antes de
  // pintar. Medir com os rótulos já escondidos não serve: dentro de algo que se ajusta ao conteúdo, como uma célula de
  // tabela, a caixa encolhe junto e cada medida esconderia mais um, até sobrar só o botão.
  const [check, setCheck] = useState(0)
  // Aberto, o "+N" não pode sumir: a medida espera fechar.
  const busy = useRef(false)
  const pending = useRef(false)
  useLayoutEffect(() => {
    busy.current = open
  }, [open])

  useLayoutEffect(() => {
    const node = root.current
    if (!auto || !node) return
    const retry = () => {
      pending.current = busy.current
      if (busy.current) return
      setFits(items.length)
      setCheck((n) => n + 1)
    }
    retry()
    const observer = new ResizeObserver(retry)
    observer.observe(node)
    // Os rótulos também: um texto que muda ou a fonte que termina de carregar os alarga sem a caixa mudar.
    const stopItems = watchItemWidths(node, ':scope > [data-label]', retry)
    let active = true
    void document.fonts?.ready.then(() => {
      if (active) retry()
    })
    return () => {
      active = false
      observer.disconnect()
      stopItems()
    }
  }, [auto, items.length])

  // Fechou com uma medida esperando: mede agora.
  useLayoutEffect(() => {
    if (open || !pending.current) return
    pending.current = false
    setFits(items.length)
    setCheck((n) => n + 1)
  }, [open, items.length])

  // Com todos à vista, conta quantos cabem numa linha, guardando lugar para o botão.
  useLayoutEffect(() => {
    const node = root.current
    if (!auto || !node || fits !== items.length) return
    const widths = [...node.querySelectorAll<HTMLElement>(':scope > [data-label]')].map((item) => item.offsetWidth)
    const gap = parseFloat(getComputedStyle(node).columnGap) || 0
    const toggle = 3 * parseFloat(getComputedStyle(document.documentElement).fontSize)
    let used = 0
    let n = 0
    for (; n < widths.length; n++) {
      const next = used + widths[n] + (n > 0 ? gap : 0)
      const room = node.clientWidth - (n < widths.length - 1 ? toggle + gap : 0)
      if (next > room) break
      used = next
    }
    if (n !== fits) setFits(n)
  }, [auto, check, fits, items.length])

  const more = `Show +${hidden} more`

  return (
    <Element {...props} ref={root} className={`label-group${auto && !expanded ? ' label-group--auto' : ''} ${className}`.trim()}>
      {items.map((child, index) => (
        <Item key={index} data-label="" className={`label-group__item${!expanded && index >= count ? ' label-group__item--hidden' : ''}`}>
          {child}
        </Item>
      ))}
      {hidden > 0 && (
        <Item className="label-group__item">
          {overflowStyle === 'inline' ? (
            <button type="button" className="label-group__toggle" aria-expanded={open} aria-label={open ? 'Show less' : more} onClick={() => setOpen(!open)}>
              {open ? 'Show less' : `+${hidden}`}
            </button>
          ) : (
            <AnchoredOverlay
              open={open}
              onOpen={() => setOpen(true)}
              onClose={() => setOpen(false)}
              aria-label="All labels"
              renderAnchor={(anchor) => (
                <button type="button" {...anchor} className="label-group__toggle" aria-label={more}>
                  +{hidden}
                </button>
              )}
            >
              <div className="label-group__all">
                <div className="label-group__list">{items}</div>
                <IconButton icon={X} variant="ghost" size="sm" aria-label="Close" onClick={() => setOpen(false)} />
              </div>
            </AnchoredOverlay>
          )}
        </Item>
      )}
    </Element>
  )
}
