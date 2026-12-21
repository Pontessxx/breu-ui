import { X } from 'lucide-react'
import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { useMediaQuery } from '../../../hooks/useMediaQuery.ts'
import { useOverlayBehavior } from '../../../hooks/useOverlayBehavior.ts'
import { IconButton } from '../../atoms/IconButton/IconButton.tsx'
import { DialogContext, useDialog } from './DialogContext.ts'
import './Dialog.scss'

export type DialogPosition = 'center' | 'left' | 'right' | 'bottom' | 'fullscreen'

export type DialogProps = {
  /** The `Dialog.Header`, `Dialog.Body` and `Dialog.Footer`. */
  children: ReactNode
  /** Called when someone asks to close it. The consumer stops rendering the dialog. */
  onClose: (gesture: 'close-button' | 'escape' | 'backdrop') => void
  /** Width: `sm` 20rem, `md` 30rem (default), `lg` 40rem, `xl` 60rem. Also accepts a CSS length, such as `'36rem'`. */
  width?: 'sm' | 'md' | 'lg' | 'xl' | (string & {})
  /** `auto` grows with the content (default). `sm` is 27rem tall, `lg` 37.5rem. Beyond the height, the body scrolls. */
  height?: 'auto' | 'sm' | 'lg'
  /** Where the dialog appears. A single value, or one per screen size: `{ narrow: 'bottom', regular: 'center' }`. Defaults to `center`. */
  position?: DialogPosition | { narrow?: DialogPosition; regular?: DialogPosition }
  /** The vertical alignment, only with `position="center"`. Defaults to `center`. */
  align?: 'top' | 'center' | 'bottom'
  /** `alertdialog` is for when an answer is needed, such as a confirmation. */
  role?: 'dialog' | 'alertdialog'
  /** Closes on a click on the dark backdrop. Defaults to `true`. Turn it off when there is a form with something unsaved. */
  closeOnBackdropClick?: boolean
  /** Who receives focus on open. Defaults to the first element Tab reaches: the close button. */
  initialFocusRef?: RefObject<HTMLElement | null>
  /** Who receives focus on close. Defaults to whatever had focus before opening. */
  returnFocusRef?: RefObject<HTMLElement | null>
  /** A name for the dialog, when there is no `Dialog.Title`. */
  'aria-label'?: string
  /** Extra class for the dialog. */
  className?: string
}

const WIDTHS = ['sm', 'md', 'lg', 'xl']

/**
 * A surface that asks for full attention: the rest of the page is paused, dimmed and inert until the dialog closes.
 * Composed with `Dialog.Header` (with `Dialog.Title` and `Dialog.Subtitle`), `Dialog.Body` and `Dialog.Footer`.
 *
 * Rendered means open: render it to open, and stop rendering it in `onClose`.
 */
export function Dialog({
  children,
  onClose,
  width = 'md',
  height = 'auto',
  position = 'center',
  align = 'center',
  role = 'dialog',
  closeOnBackdropClick = true,
  initialFocusRef,
  returnFocusRef,
  'aria-label': ariaLabel,
  className = '',
}: DialogProps) {
  const uid = useId()
  const surface = useRef<HTMLDivElement>(null)
  const pressedBackdrop = useRef(false)
  const [hasSubtitle, setHasSubtitle] = useState(false)
  const regular = useMediaQuery('(min-width: 40rem)')

  const effective: DialogPosition =
    typeof position === 'string' ? position : ((regular ? position.regular : position.narrow) ?? position.regular ?? position.narrow ?? 'center')

  useOverlayBehavior(surface, {
    modal: true,
    trapFocus: true,
    onEscape: () => onClose('escape'),
    initialFocusRef,
    returnFocusRef,
  })

  const titleId = `${uid}-title`
  const subtitleId = `${uid}-subtitle`
  const bodyId = `${uid}-body`
  const named = ariaLabel ? { 'aria-label': ariaLabel } : { 'aria-labelledby': titleId }
  // Com subtítulo, ele descreve o diálogo. Num alertdialog sem subtítulo, o corpo é a descrição: é o que se confirma.
  const describedBy = hasSubtitle ? subtitleId : role === 'alertdialog' ? bodyId : undefined

  const custom = typeof width === 'string' && !WIDTHS.includes(width)
  const classes = [
    'dialog',
    `dialog--${effective}`,
    effective === 'center' && `dialog--align-${align}`,
    !custom && `dialog--width-${width}`,
    `dialog--height-${height}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return createPortal(
    <div
      className={`dialog-backdrop dialog-backdrop--${effective}${effective === 'center' ? ` dialog-backdrop--align-${align}` : ''}`}
      data-overlay-layer=""
      // O clique só fecha se começou e terminou no fundo: arrastar para selecionar texto e soltar fora não fecha.
      onPointerDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget
      }}
      onClick={(event) => {
        if (closeOnBackdropClick && pressedBackdrop.current && event.target === event.currentTarget) onClose('backdrop')
        pressedBackdrop.current = false
      }}
    >
      <DialogContext.Provider value={{ titleId, subtitleId, bodyId, close: () => onClose('close-button'), registerSubtitle: setHasSubtitle }}>
        <div
          ref={surface}
          className={classes}
          role={role}
          aria-modal="true"
          aria-describedby={describedBy}
          tabIndex={-1}
          style={custom ? { width } : undefined}
          {...named}
        >
          {children}
        </div>
      </DialogContext.Provider>
    </div>,
    document.body,
  )
}

/** The header: the title, an optional subtitle, and the close button, which is always there. */
function Header({ children }: { children: ReactNode }) {
  const { close } = useDialog()
  return (
    <div className="dialog__header">
      <div className="dialog__heading">{children}</div>
      <IconButton icon={X} variant="ghost" size="sm" aria-label="Close" onClick={close} />
    </div>
  )
}

/** The dialog's title: it names the dialog. Say what the dialog is or does. */
function Title({ children, as: Tag = 'h2' }: { children: ReactNode; as?: 'h1' | 'h2' | 'h3' }) {
  const { titleId } = useDialog()
  return (
    <Tag id={titleId} className="dialog__title">
      {children}
    </Tag>
  )
}

/** One more line of context, under the title. Describes the dialog for screen readers. */
function Subtitle({ children }: { children: ReactNode }) {
  const { subtitleId, registerSubtitle } = useDialog()
  useLayoutEffect(() => {
    registerSubtitle(true)
    return () => registerSubtitle(false)
  }, [registerSubtitle])
  return (
    <p id={subtitleId} className="dialog__subtitle">
      {children}
    </p>
  )
}

/** The content. It scrolls on its own when taller than the dialog, and then joins the Tab order so it can be scrolled with the keyboard. */
function Body({ children }: { children: ReactNode }) {
  const { bodyId, titleId } = useDialog()
  const ref = useRef<HTMLDivElement>(null)
  const [scrolls, setScrolls] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const measure = () => setScrolls(node.scrollHeight > node.clientHeight)
    measure()
    // O corpo e o que está dentro dele: com a altura do diálogo fixa, o corpo não muda de tamanho quando o conteúdo
    // cresce depois de aberto, como uma lista que carrega. Mudar a região não muda tamanho nenhum: não há laço.
    const observer = new ResizeObserver(measure)
    const track = () => {
      observer.observe(node)
      for (const child of node.children) observer.observe(child)
    }
    track()
    const mutations = new MutationObserver(() => {
      track()
      measure()
    })
    mutations.observe(node, { childList: true, subtree: true, characterData: true })
    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [])

  return (
    <div
      ref={ref}
      id={bodyId}
      className="dialog__body"
      // Uma região que rola precisa de nome e de foco, ou o teclado não a alcança.
      {...(scrolls ? { tabIndex: 0, role: 'region', 'aria-labelledby': titleId } : {})}
    >
      {children}
    </div>
  )
}

/** The footer: the buttons. The main action goes on the right, and the secondary ones to its left. */
function Footer({ children }: { children: ReactNode }) {
  return <div className="dialog__footer">{children}</div>
}

Dialog.Header = Header
Dialog.Title = Title
Dialog.Subtitle = Subtitle
Dialog.Body = Body
Dialog.Footer = Footer
