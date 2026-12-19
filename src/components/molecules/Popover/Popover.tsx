import { createContext, useContext, useEffect, useRef, type HTMLAttributes, type ReactNode, type RefObject } from 'react'
import './Popover.scss'

export type PopoverCaret =
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
  | 'left-top'
  | 'left-bottom'
  | 'right-top'
  | 'right-bottom'

const PopoverContext = createContext<{ open: boolean } | null>(null)

type PopoverProps = {
  /** The `Popover.Content`. */
  children: ReactNode
  /** Whether it is shown. The consumer keeps this state. */
  open?: boolean
  /** Where the triangle that points to the element goes. Defaults to `top`: the popover sits below the element. */
  caret?: PopoverCaret
  /** Stays in the page flow instead of being absolute. Without it, the consumer positions it, for example with `style`. */
  relative?: boolean
  /** Extra class for the popover. */
  className?: string
  /** Inline styles, usually to position it. */
  style?: HTMLAttributes<HTMLDivElement>['style']
}

/**
 * A notice that draws attention to an element on the screen, with a triangle pointing to it. It is only the surface:
 * it does not open by itself, trap focus, have a role or close with Esc. The consumer takes care of that (see Accessibility).
 * Use it sparingly, and never for something critical, such as an error.
 */
export function Popover({ children, open = false, caret = 'top', relative = false, className = '', style }: PopoverProps) {
  return (
    <PopoverContext.Provider value={{ open }}>
      <div
        className={`popover popover--caret-${caret}${relative ? ' popover--relative' : ''}${open ? ' popover--open' : ''} ${className}`.trim()}
        style={style}
      >
        {children}
      </div>
    </PopoverContext.Provider>
  )
}

type ContentProps = Omit<HTMLAttributes<HTMLDivElement>, 'onKeyDown'> & {
  children: ReactNode
  /** `xs` 16rem, `sm` 20rem (default), `md` 30rem, `lg` 40rem, `xl` 60rem, or `auto`. */
  width?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'auto'
  /** `fit-content` (default) or a height from the scale: `sm` 16rem, `md` 20rem, `lg` 27rem, `xl` 37.5rem. */
  height?: 'sm' | 'md' | 'lg' | 'xl' | 'fit-content' | 'auto'
  /** Defaults to `visible` when the height is free, and `auto` (scrolls) when the height is fixed. Scrolling clips the triangle. */
  overflow?: 'auto' | 'hidden' | 'scroll' | 'visible'
  /** Called on a click outside the content, while the popover is open. */
  onClickOutside?: (event: PointerEvent) => void
  /** Called when Esc is pressed, while the popover is open. */
  onEscape?: (event: KeyboardEvent) => void
  /** Elements where a click does not count as outside, usually the button that opens it. */
  ignoreClickRefs?: RefObject<HTMLElement | null>[]
  /** A role, if the content calls for one: `dialog` for a form, `status` to announce, `complementary` for something on the side. */
  role?: 'dialog' | 'status' | 'complementary'
}

/** The body of the popover. It also listens for Esc and clicks outside, and hands them to the consumer. */
function Content({
  children,
  width = 'sm',
  height = 'fit-content',
  overflow: overflowProp,
  onClickOutside,
  onEscape,
  ignoreClickRefs,
  className = '',
  ...rest
}: ContentProps) {
  const open = useContext(PopoverContext)?.open ?? false
  // Com altura livre não há o que rolar, e `visible` deixa o triângulo aparecer: `auto` o cortaria.
  const overflow = overflowProp ?? (height === 'fit-content' || height === 'auto' ? 'visible' : 'auto')
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onEscape?.(event)
    }
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node
      if (ref.current?.contains(target) || ignoreClickRefs?.some((item) => item.current?.contains(target))) return
      onClickOutside?.(event)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open, onEscape, onClickOutside, ignoreClickRefs])

  return (
    <div
      ref={ref}
      className={`popover__content popover__content--width-${width} popover__content--height-${height} popover__content--overflow-${overflow} ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  )
}

Popover.Content = Content
