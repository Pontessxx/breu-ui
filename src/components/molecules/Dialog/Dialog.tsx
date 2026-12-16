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
  children: ReactNode
  /** Chamado quando alguém pede para fechar. Quem usa deixa de renderizar o diálogo. */
  onClose: (gesture: 'close-button' | 'escape' | 'backdrop') => void
  /** Largura: `small` 20rem, `medium` 30rem (padrão), `large` 40rem, `xlarge` 60rem. Aceita também um comprimento CSS, como `'36rem'`. */
  width?: 'small' | 'medium' | 'large' | 'xlarge' | (string & {})
  /** `auto` cresce com o conteúdo (padrão). `small` 27rem de altura, `large` 37.5rem. Passando da altura, o corpo rola. */
  height?: 'auto' | 'small' | 'large'
  /** Onde o diálogo aparece. Um valor só, ou um por tamanho de tela: `{ narrow: 'bottom', regular: 'center' }`. O padrão é `center`. */
  position?: DialogPosition | { narrow?: DialogPosition; regular?: DialogPosition }
  /** O alinhamento vertical, só com `position="center"`. O padrão é `center`. */
  align?: 'top' | 'center' | 'bottom'
  /** `alertdialog` é para quem precisa de uma resposta, como uma confirmação. */
  role?: 'dialog' | 'alertdialog'
  /** Fecha ao clicar no fundo escuro. O padrão é `true`. Desligue quando há um formulário com algo por salvar. */
  closeOnBackdropClick?: boolean
  /** Quem recebe o foco ao abrir. O padrão é o primeiro elemento que o Tab alcança: o botão de fechar. */
  initialFocusRef?: RefObject<HTMLElement | null>
  /** Quem recebe o foco ao fechar. O padrão é quem tinha o foco antes de abrir. */
  returnFocusRef?: RefObject<HTMLElement | null>
  /** Um nome para o diálogo, quando não há um `Dialog.Title`. */
  'aria-label'?: string
  className?: string
}

const WIDTHS = { small: 'sm', medium: 'md', large: 'lg', xlarge: 'xl' } as const

/**
 * Uma superfície que pede a atenção toda: o resto da página fica parado, escurecido e inerte até o diálogo fechar.
 * Compõe-se com `Dialog.Header` (com `Dialog.Title` e `Dialog.Subtitle`), `Dialog.Body` e `Dialog.Footer`.
 *
 * Existir é estar aberto: renderize-o para abrir, e deixe de renderizá-lo em `onClose`.
 */
export function Dialog({
  children,
  onClose,
  width = 'medium',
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

  const custom = typeof width === 'string' && !(width in WIDTHS)
  const classes = [
    'dialog',
    `dialog--${effective}`,
    effective === 'center' && `dialog--align-${align}`,
    !custom && `dialog--width-${WIDTHS[width as keyof typeof WIDTHS]}`,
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

/** O cabeçalho: o título, um subtítulo opcional, e o botão de fechar, que nunca falta. */
function Header({ children }: { children: ReactNode }) {
  const { close } = useDialog()
  return (
    <div className="dialog__header">
      <div className="dialog__heading">{children}</div>
      <IconButton icon={X} variant="ghost" size="sm" aria-label="Close" onClick={close} />
    </div>
  )
}

/** O título do diálogo: dá o nome a ele. Diga o que o diálogo é ou faz. */
function Title({ children, as: Tag = 'h2' }: { children: ReactNode; as?: 'h1' | 'h2' | 'h3' }) {
  const { titleId } = useDialog()
  return (
    <Tag id={titleId} className="dialog__title">
      {children}
    </Tag>
  )
}

/** Uma linha a mais de contexto, sob o título. Descreve o diálogo para leitores de tela. */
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

/** O conteúdo. Rola sozinho quando passa da altura do diálogo, e então entra na ordem do Tab para dar para rolar pelo teclado. */
function Body({ children }: { children: ReactNode }) {
  const { bodyId, titleId } = useDialog()
  const ref = useRef<HTMLDivElement>(null)
  const [scrolls, setScrolls] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const measure = () => setScrolls(node.scrollHeight > node.clientHeight)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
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

/** O rodapé: os botões. A ação principal fica à direita, e as secundárias à esquerda dela. */
function Footer({ children }: { children: ReactNode }) {
  return <div className="dialog__footer">{children}</div>
}

Dialog.Header = Header
Dialog.Title = Title
Dialog.Subtitle = Subtitle
Dialog.Body = Body
Dialog.Footer = Footer
