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
  /** O `Popover.Content`. */
  children: ReactNode
  /** Se aparece. Quem usa guarda esse estado. */
  open?: boolean
  /** Onde fica o triângulo que aponta para o elemento. O padrão é `top`: o popover fica abaixo do elemento. */
  caret?: PopoverCaret
  /** Fica no fluxo da página, em vez de absoluto. Sem isso, quem usa o posiciona, por exemplo com `style`. */
  relative?: boolean
  className?: string
  style?: HTMLAttributes<HTMLDivElement>['style']
}

/**
 * Um aviso que chama a atenção para um elemento da tela, com um triângulo apontando para ele. É só a superfície:
 * não abre sozinho, não prende o foco, não tem papel e não fecha com Esc. Quem usa cuida disso (veja Accessibility).
 * Use pouco, e nunca para algo crítico, como um erro.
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
  /** `xs` 16rem, `sm` 20rem (padrão), `md` 30rem, `lg` 40rem, `xl` 60rem, ou `auto`. */
  width?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'auto'
  /** `fit-content` (padrão) ou uma altura da escala: `sm` 16rem, `md` 20rem, `lg` 27rem, `xl` 37.5rem. */
  height?: 'sm' | 'md' | 'lg' | 'xl' | 'fit-content' | 'auto'
  /** O padrão é `visible` com altura livre, e `auto` (rola) quando a altura é fixa. Rolar corta o triângulo. */
  overflow?: 'auto' | 'hidden' | 'scroll' | 'visible'
  /** Chamado num clique fora do conteúdo, enquanto o popover está aberto. */
  onClickOutside?: (event: PointerEvent) => void
  /** Chamado ao apertar Esc, enquanto o popover está aberto. */
  onEscape?: (event: KeyboardEvent) => void
  /** Elementos em que um clique não conta como fora, em geral o botão que abre. */
  ignoreClickRefs?: RefObject<HTMLElement | null>[]
  /** Um papel, se o conteúdo pede um: `dialog` para um formulário, `status` para anunciar, `complementary` para algo à parte. */
  role?: 'dialog' | 'status' | 'complementary'
}

/** O corpo do popover. Também ouve Esc e cliques fora, e os entrega a quem usa. */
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
