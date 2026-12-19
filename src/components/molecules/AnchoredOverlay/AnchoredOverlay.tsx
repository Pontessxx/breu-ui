import { useId, useRef, type KeyboardEvent, type MouseEvent, type ReactElement, type ReactNode, type RefObject } from 'react'
import { useAnchoredPosition, type OverlayAlign, type OverlaySide } from '../../../hooks/useAnchoredPosition.ts'
import { Overlay, type OverlayHeight, type OverlayWidth } from '../Overlay/Overlay.tsx'

/** What `renderAnchor` receives to spread on the element that opens the surface. */
export type AnchorProps = {
  ref: (node: HTMLElement | null) => void
  id: string
  'aria-haspopup': 'dialog' | 'menu'
  'aria-expanded': boolean
  'aria-controls': string | undefined
  onClick: (event: MouseEvent<HTMLElement>) => void
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void
}

export type AnchoredOverlayProps = {
  /** Whether the surface is open. The consumer keeps this state. */
  open: boolean
  /** Called when it is closed and someone tries to open it: by clicking the anchor, or with the down arrow. */
  onOpen?: (gesture: 'anchor-click' | 'anchor-key-press') => void
  /** Called when it is open and someone tries to close it: by clicking the anchor, clicking outside or with Esc. */
  onClose?: (gesture: 'anchor-click' | 'click-outside' | 'escape') => void
  /** Draws the anchor. Spread the props it receives on the element: they give it the name, the state and the keyboard. */
  renderAnchor: ((props: AnchorProps) => ReactElement) | null
  /** The element that positions the surface. Required when `renderAnchor` is null: for an anchor that lives elsewhere. */
  anchorRef?: RefObject<HTMLElement | null>
  /** Which side of the anchor the surface is on. Defaults to `outside-bottom`. */
  side?: OverlaySide
  /** How it aligns to the anchor on the other axis. Defaults to `start`. */
  align?: OverlayAlign
  /** Distance, in rem, to the anchor. Defaults to 0.25. */
  anchorOffset?: number
  /** Inward shift, in rem, from the alignment edge. Defaults to 0. */
  alignmentOffset?: number
  /** The role of the surface. Defaults to `dialog`. */
  role?: 'dialog' | 'menu' | 'listbox' | 'region'
  /** The name of the surface for screen readers. Required, unless `aria-labelledby` gives it one. */
  'aria-label'?: string
  /** The id of the visible title that names the surface. */
  'aria-labelledby'?: string
  /** Width, from the overlay scale. */
  width?: OverlayWidth
  /** Height, from the overlay scale. */
  height?: OverlayHeight
  /** Extra class for the surface. */
  className?: string
  /** The content of the surface. */
  children: ReactNode
}

/**
 * Opens a surface next to an anchor and keeps it there. It flips sides when there is no room, takes and returns
 * keyboard focus, and closes with Esc or a click outside. Focus is trapped inside while it is open.
 */
export function AnchoredOverlay({
  open,
  onOpen,
  onClose,
  renderAnchor,
  anchorRef: anchorRefProp,
  side = 'outside-bottom',
  align = 'start',
  anchorOffset = 0.25,
  alignmentOffset = 0,
  role = 'dialog',
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  width = 'auto',
  height = 'auto',
  className,
  children,
}: AnchoredOverlayProps) {
  const uid = useId()
  const ownAnchor = useRef<HTMLElement | null>(null)
  const anchor = anchorRefProp ?? ownAnchor
  const floating = useRef<HTMLDivElement | null>(null)
  const overlayId = `${uid}-overlay`
  const position = useAnchoredPosition(anchor, floating, open, { side, align, anchorOffset, alignmentOffset })

  const anchorProps: AnchorProps = {
    ref: (node) => {
      ownAnchor.current = node
    },
    id: `${uid}-anchor`,
    'aria-haspopup': role === 'menu' ? 'menu' : 'dialog',
    'aria-expanded': open,
    'aria-controls': open ? overlayId : undefined,
    onClick: () => (open ? onClose?.('anchor-click') : onOpen?.('anchor-click')),
    onKeyDown: (event) => {
      if (event.key === 'ArrowDown' && !open) {
        event.preventDefault()
        onOpen?.('anchor-key-press')
      }
    },
  }

  return (
    <>
      {/* A âncora recebe uma ref de callback: nada é lido na renderização. O aviso é falso positivo. */}
      {/* oxlint-disable-next-line react/refs */}
      {renderAnchor?.(anchorProps)}
      {open && (
        <Overlay
          ref={floating}
          role={role}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
          width={width}
          height={height}
          top={position?.top}
          left={position?.left}
          inPage={position ? !position.pinned : false}
          visibility={position ? 'visible' : 'hidden'}
          className={className}
          trapFocus
          returnFocusRef={anchor}
          ignoreClickRefs={[anchor]}
          onEscape={() => onClose?.('escape')}
          onClickOutside={() => onClose?.('click-outside')}
        >
          <div id={overlayId} style={{ display: 'contents' }}>
            {children}
          </div>
        </Overlay>
      )}
    </>
  )
}
