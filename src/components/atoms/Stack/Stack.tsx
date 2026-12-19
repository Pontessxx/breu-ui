import type { ElementType, HTMLAttributes } from 'react'
import './Stack.scss'

export type StackSpace = 'none' | '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
export type StackDirection = 'vertical' | 'horizontal'
type Breakpoint = 'base' | 'sm' | 'md' | 'lg' | 'xl'

type StackProps = HTMLAttributes<HTMLElement> & {
  /** The HTML element to render. */
  as?: ElementType
  /** One value, or one per screen width, from the phone up: `{ base: 'vertical', md: 'horizontal' }`. */
  direction?: StackDirection | Partial<Record<Breakpoint, StackDirection>>
  /** The space between the children, on the DS scale. */
  gap?: StackSpace
  /** The space around the children, on the DS scale. */
  padding?: StackSpace
  /** On the cross axis: horizontal when the stack is vertical. */
  align?: 'stretch' | 'start' | 'center' | 'end' | 'baseline'
  /** On the main axis. */
  justify?: 'start' | 'center' | 'end' | 'space-between' | 'space-evenly'
  /** Wraps to the next line when it does not fit. */
  wrap?: boolean
}

/** Stacks its children vertically or horizontally, with the same space between them. */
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
  /** The HTML element to render, such as `li` inside a `ul`. */
  as?: ElementType
  /** Takes the remaining space. */
  grow?: boolean
  /** Can shrink. With `false`, keeps the size of its content. */
  shrink?: boolean
}

/** Only needed when a child grows or must not shrink. */
function Item({ as: Element = 'div', grow = false, shrink = true, className = '', ...props }: ItemProps) {
  return <Element {...props} className={`stack__item${grow ? ' stack__item--grow' : ''}${shrink ? '' : ' stack__item--fixed'} ${className}`.trim()} />
}

Stack.Item = Item
