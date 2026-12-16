import { useRef, type CSSProperties, type ReactNode, type Ref } from 'react'
import { createPortal } from 'react-dom'
import { useOverlayBehavior, type OverlayBehavior } from '../../../hooks/useOverlayBehavior.ts'
import './Overlay.scss'

export type OverlayWidth = 'auto' | 'small' | 'medium' | 'large' | 'xlarge'
export type OverlayHeight = 'auto' | 'small' | 'medium' | 'large' | 'xlarge'

export type OverlayProps = OverlayBehavior & {
  ref?: Ref<HTMLDivElement>
  children: ReactNode
  /** `dialog` na maioria das vezes. `menu` quando é uma lista de ações como num menu de desktop. */
  role?: 'dialog' | 'alertdialog' | 'menu' | 'listbox' | 'region'
  /** O nome da superfície, lido por leitores de tela. Descreve a finalidade, e pode repetir um título. */
  'aria-label'?: string
  /** O id do título visível, no lugar de `aria-label`. */
  'aria-labelledby'?: string
  'aria-describedby'?: string
  /** Largura da escala de overlay do Breu: small 20rem, medium 30rem, large 40rem, xlarge 60rem. `auto` ajusta ao conteúdo. */
  width?: OverlayWidth
  /** Altura da escala: small 16rem, medium 20rem, large 27rem, xlarge 37.5rem. `auto` ajusta ao conteúdo. */
  height?: OverlayHeight
  /** Altura máxima, na mesma escala. Passando dela, o conteúdo rola. O padrão é a altura da janela. */
  maxHeight?: Exclude<OverlayHeight, 'auto'>
  /**
   * `hidden` a deixa invisível e sem cliques, mas medível e capaz de receber o foco: serve para medir antes de mostrar.
   * Não usa `visibility: hidden`, que impediria o foco de entrar.
   */
  visibility?: 'visible' | 'hidden'
  /** `top` e `left` são do documento: o overlay rola com a página, por baixo do cabeçalho preso. */
  inPage?: boolean
  /** Posição, em pixels da janela. Valores medidos em tempo de execução, como os de `AnchoredOverlay`. */
  top?: number
  left?: number
  className?: string
}

/**
 * A superfície que flutua: a base de menus, popovers e diálogos. Cuida do que toda superfície dessas precisa: Esc,
 * clique fora, foco que entra e volta, e (com `trapFocus`) foco preso. Não é para usar sozinha: prefira o
 * `AnchoredOverlay` ou o `Dialog`.
 *
 * Existir é estar aberta: renderize-a quando quiser mostrá-la, e deixe de renderizá-la para fechar.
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
  useOverlayBehavior(own, behavior)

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
      style={{ '--overlay-top': `${top}px`, '--overlay-left': `${left}px` } as CSSProperties}
    >
      {children}
    </div>,
    document.body,
  )
}
