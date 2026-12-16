import { useId, useRef, type KeyboardEvent, type MouseEvent, type ReactElement, type ReactNode, type RefObject } from 'react'
import { useAnchoredPosition, type OverlayAlign, type OverlaySide } from '../../../hooks/useAnchoredPosition.ts'
import { Overlay, type OverlayHeight, type OverlayWidth } from '../Overlay/Overlay.tsx'

/** O que `renderAnchor` recebe para espalhar no elemento que abre a superfície. */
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
  /** Se a superfície está aberta. Quem usa guarda esse estado. */
  open: boolean
  /** Chamado quando está fechada e alguém tenta abri-la: clicando na âncora, ou com a seta para baixo. */
  onOpen?: (gesture: 'anchor-click' | 'anchor-key-press') => void
  /** Chamado quando está aberta e alguém tenta fechá-la: clicando na âncora, clicando fora ou com Esc. */
  onClose?: (gesture: 'anchor-click' | 'click-outside' | 'escape') => void
  /** Desenha a âncora. Espalhe as props recebidas no elemento: ele ganha nome, estado e teclado. */
  renderAnchor: ((props: AnchorProps) => ReactElement) | null
  /** O elemento que posiciona a superfície. Com `renderAnchor` nulo, é obrigatório: serve para uma âncora que está longe. */
  anchorRef?: RefObject<HTMLElement | null>
  /** De que lado da âncora a superfície fica. O padrão é `outside-bottom`. */
  side?: OverlaySide
  /** Como alinha à âncora no outro eixo. O padrão é `start`. */
  align?: OverlayAlign
  /** Distância, em rem, até a âncora. O padrão é 0,25. */
  anchorOffset?: number
  /** Empurrão, em rem, para dentro a partir da borda de alinhamento. O padrão é 0. */
  alignmentOffset?: number
  /** O papel da superfície. O padrão é `dialog`. */
  role?: 'dialog' | 'menu' | 'listbox' | 'region'
  /** O nome da superfície para leitores de tela. Obrigatório, a menos que `aria-labelledby` dê um. */
  'aria-label'?: string
  'aria-labelledby'?: string
  width?: OverlayWidth
  height?: OverlayHeight
  className?: string
  children: ReactNode
}

/**
 * Abre uma superfície junto a uma âncora, e a mantém junto dela. Inverte de lado quando falta espaço, entra e sai do
 * foco do teclado, e fecha com Esc ou com um clique fora. O foco fica preso dentro dela enquanto está aberta.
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
