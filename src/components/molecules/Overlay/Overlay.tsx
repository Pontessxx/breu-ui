import { useRef, type CSSProperties, type ReactNode, type Ref } from 'react'
import { createPortal } from 'react-dom'
import { useOverlayBehavior, type OverlayBehavior } from '../../../hooks/useOverlayBehavior.ts'
import './Overlay.scss'

export type OverlayWidth = 'auto' | 'sm' | 'md' | 'lg' | 'xl'
export type OverlayHeight = 'auto' | 'sm' | 'md' | 'lg' | 'xl'

export type OverlayProps = OverlayBehavior & {
  ref?: Ref<HTMLDivElement>
  /** The content of the surface. */
  children: ReactNode
  /** `dialog` most of the time. `menu` when it is a list of actions, as in a desktop menu. */
  role?: 'dialog' | 'alertdialog' | 'menu' | 'listbox' | 'region'
  /** The name of the surface, read by screen readers. It describes the purpose, and may repeat a title. */
  'aria-label'?: string
  /** The id of the visible title, instead of `aria-label`. */
  'aria-labelledby'?: string
  /** The id of the text that describes the surface. */
  'aria-describedby'?: string
  /** Width from the Breu overlay scale: sm 20rem, md 30rem, lg 40rem, xl 60rem. `auto` fits the content. */
  width?: OverlayWidth
  /** Height from the scale: sm 16rem, md 20rem, lg 27rem, xl 37.5rem. `auto` fits the content. */
  height?: OverlayHeight
  /** Maximum height, on the same scale. Beyond it, the content scrolls. Defaults to the height of the window. */
  maxHeight?: Exclude<OverlayHeight, 'auto'>
  /**
   * `hidden` makes it invisible and unclickable, but measurable and able to receive focus: useful to measure before showing.
   * It does not use `visibility: hidden`, which would keep focus from entering.
   */
  visibility?: 'visible' | 'hidden'
  /** `top` and `left` are relative to the document: the overlay scrolls with the page, under the sticky header. */
  inPage?: boolean
  /** Position, in window pixels. Values measured at runtime, such as the ones from `AnchoredOverlay`. */
  top?: number
  /** Distance from the left edge, in pixels. See `top`. */
  left?: number
  /** Extra class for the surface. */
  className?: string
}

/**
 * The floating surface: the base of menus, popovers and dialogs. It takes care of what every one of them needs: Esc,
 * clicks outside, focus that enters and returns, and (with `trapFocus`) trapped focus. Not meant to be used alone: prefer
 * `AnchoredOverlay` or `Dialog`.
 *
 * Rendered means open: render it when you want to show it, and stop rendering it to close.
 */
export function Overlay({
  ref,
  children,
  role,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  'aria-describedby': ariaDescribedby,
  width = 'auto',
  height = 'auto',
  maxHeight,
  visibility = 'visible',
  inPage = false,
  top = 0,
  left = 0,
  className = '',
  ...behavior
}: OverlayProps) {
  const own = useRef<HTMLDivElement | null>(null)
  const { onPointerDownCapture } = useOverlayBehavior(own, behavior)

  const classes = ['overlay', visibility === 'hidden' && 'overlay--hidden', inPage && 'overlay--in-page', `overlay--width-${width}`, `overlay--height-${height}`, maxHeight && `overlay--max-${maxHeight}`, className]
    .filter(Boolean)
    .join(' ')

  return createPortal(
    <div
      ref={(node) => {
        own.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      }}
      className={classes}
      role={role}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      aria-describedby={ariaDescribedby}
      aria-modal={behavior.modal ? true : undefined}
      tabIndex={-1}
      data-overlay-layer=""
      onPointerDownCapture={onPointerDownCapture}
      style={{ '--overlay-top': `${top}px`, '--overlay-left': `${left}px` } as CSSProperties}
    >
      {children}
    </div>,
    document.body,
  )
}
