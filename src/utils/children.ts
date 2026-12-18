import { Children, Fragment, cloneElement, isValidElement, type ReactNode } from 'react'

/**
 * Os filhos em fila, atravessando os Fragment (`<>…</>`), como num ternário com vários itens. Cada filho mantém uma
 * chave única, com o prefixo do Fragment de onde veio.
 */
export const flattenChildren = (nodes: ReactNode, prefix = ''): ReactNode[] =>
  Children.toArray(nodes).flatMap((node) => {
    if (!isValidElement<{ children?: ReactNode }>(node)) return [node]
    const key = `${prefix}${node.key ?? ''}`
    if (node.type === Fragment) return flattenChildren(node.props.children, `${key}/`)
    return [prefix ? cloneElement(node, { key }) : node]
  })
