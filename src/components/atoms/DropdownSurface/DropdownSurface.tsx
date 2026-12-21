import { useRef, type CSSProperties, type HTMLAttributes, type Ref, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { useAnchoredPosition } from '../../../hooks/useAnchoredPosition.ts'

export type DropdownSurfaceProps = HTMLAttributes<HTMLDivElement> & {
  ref?: Ref<HTMLDivElement>
  /** The control the list opens from. The list sits under it, or above it when there is no room below. */
  anchorRef: RefObject<HTMLElement | null>
  /** Which edge of the control the list lines up with. */
  align?: 'start' | 'end'
  /** The list is at least as wide as the control, as in a select. */
  matchWidth?: boolean
}

// A distância entre o controle e a lista: o `space(2xs)` do DS, em rem.
const GAP = 0.25

/**
 * The floating list of a control (`Select`, `ActionMenu`, `Autocomplete`). It is rendered at the end of the page, so
 * no container that scrolls or clips (a table, a dialog body, a popover) can cut it, and it stays next to its control
 * while the page or a container scrolls. Style it with the `dropdown.list` mixin. Render it only while the list is open.
 *
 * It is marked as a layer (`data-overlay-layer`): a dialog that traps focus lets focus into it.
 */
export function DropdownSurface({ ref, anchorRef, align = 'start', matchWidth = false, style, ...props }: DropdownSurfaceProps) {
  const own = useRef<HTMLDivElement | null>(null)
  const position = useAnchoredPosition(anchorRef, own, true, { side: 'outside-bottom', align, anchorOffset: GAP, alignmentOffset: 0 })

  // Até a primeira medida, a lista fica presa no canto da janela (`fixed`): o foco e a rolagem até a opção ativa,
  // que rodam antes disso, não fazem a página saltar.
  const placement = position ? (position.pinned ? 'window' : 'page') : undefined
  const coordinates = position && {
    '--dropdown-top': `${position.top}px`,
    '--dropdown-left': `${position.left}px`,
    ...(matchWidth && { '--dropdown-anchor-width': `${position.anchorWidth}px` }),
  }

  return createPortal(
    <div
      {...props}
      ref={(node) => {
        own.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      }}
      data-overlay-layer=""
      data-placement={placement}
      data-side={position?.side === 'outside-top' ? 'top' : 'bottom'}
      style={{ ...coordinates, ...style } as CSSProperties}
    />,
    document.body,
  )
}
