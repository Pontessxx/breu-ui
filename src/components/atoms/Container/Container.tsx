import type { ElementType, HTMLAttributes } from 'react'
import './Container.scss'

type ContainerProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType
  /** `page`: até 1080px, centralizado. `full`: a largura toda, para apps com tabelas grandes. */
  width?: 'page' | 'full'
}

/** A largura e a margem lateral do conteúdo de uma página. */
export function Container({ as: Element = 'div', width = 'page', className = '', ...props }: ContainerProps) {
  return <Element {...props} className={`container container--${width} ${className}`.trim()} />
}
