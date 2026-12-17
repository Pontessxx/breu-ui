import type { ElementType, HTMLAttributes } from 'react'
import './Stack.scss'

export type StackSpace = 'none' | '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
export type StackDirection = 'vertical' | 'horizontal'
type Breakpoint = 'base' | 'sm' | 'md' | 'lg' | 'xl'

type StackProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType
  /** Um valor, ou um por largura de tela, do celular para cima: `{ base: 'vertical', md: 'horizontal' }`. */
  direction?: StackDirection | Partial<Record<Breakpoint, StackDirection>>
  /** O espaço entre os filhos, na escala do DS. */
  gap?: StackSpace
  padding?: StackSpace
  /** No eixo cruzado: na vertical, a horizontal. */
  align?: 'stretch' | 'start' | 'center' | 'end' | 'baseline'
  /** No eixo principal. */
  justify?: 'start' | 'center' | 'end' | 'space-between' | 'space-evenly'
  /** Passa para a linha de baixo quando não cabe. */
  wrap?: boolean
}

/** Empilha os filhos na vertical ou na horizontal, com o mesmo espaço entre eles. */
export function Stack({
  as: Element = 'div',
  direction = 'vertical',
  gap = 'md',
  padding = 'none',
  align = 'stretch',
  justify = 'start',
  wrap = false,
  className = '',
  ...props
}: StackProps) {
  const directions = typeof direction === 'string' ? { base: direction } : { base: 'vertical', ...direction }
  const classes = [
    'stack',
    `stack--gap-${gap}`,
    `stack--padding-${padding}`,
    `stack--align-${align}`,
    `stack--justify-${justify}`,
    wrap && 'stack--wrap',
    ...Object.entries(directions).map(([at, value]) => `stack--${at}-${value}`),
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <Element {...props} className={classes} />
}

type ItemProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType
  /** Ocupa o espaço que sobra. */
  grow?: boolean
  /** Pode encolher. Com `false`, mantém o tamanho do conteúdo. */
  shrink?: boolean
}

/** Só é preciso quando um filho cresce ou não pode encolher. */
function Item({ as: Element = 'div', grow = false, shrink = true, className = '', ...props }: ItemProps) {
  return <Element {...props} className={`stack__item${grow ? ' stack__item--grow' : ''}${shrink ? '' : ' stack__item--fixed'} ${className}`.trim()} />
}

Stack.Item = Item
