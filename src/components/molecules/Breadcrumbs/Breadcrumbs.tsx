import { ChevronRight, Ellipsis } from 'lucide-react'
import { isValidElement, useLayoutEffect, useRef, useState } from 'react'
import type { ReactElement, ReactNode } from 'react'
import { Link, useNavigate, type To } from 'react-router-dom'
import { IconButton } from '../../atoms/IconButton/IconButton.tsx'
import { ActionList } from '../ActionList/ActionList.tsx'
import { ActionMenu } from '../ActionMenu/ActionMenu.tsx'
import { flattenChildren } from '../../../utils/children.ts'
import './Breadcrumbs.scss'

type ItemProps = {
  /** O texto do item. Use o mesmo texto do título da página. No menu de estouro, só texto cabe. */
  children: string
  /** Para o roteador da aplicação. */
  to?: To
  /** Para um link comum. */
  href?: string
  /** A página atual. Marca o link com `aria-current="page"`. Faça isso no último item. */
  selected?: boolean
}

/**
 * Um nível do caminho. Com `to` ou `href` vira um link. Sem nenhum dos dois, vira texto, como o nome de uma seção
 * que não tem página própria.
 */
function Item({ children, to, href, selected = false }: ItemProps) {
  const current = selected ? ('page' as const) : undefined
  if (to !== undefined) {
    return (
      <Link className="breadcrumbs__link" to={to} aria-current={current}>
        {children}
      </Link>
    )
  }
  if (href !== undefined) {
    return (
      <a className="breadcrumbs__link" href={href} aria-current={current}>
        {children}
      </a>
    )
  }
  return (
    <span className="breadcrumbs__text" aria-current={current}>
      {children}
    </span>
  )
}

type BreadcrumbsProps = {
  /**
   * O que fazer quando os itens não cabem. `wrap`: quebram de linha. `menu`: os do meio vão para um menu "…", e o primeiro
   * e o último ficam à vista. `menu-with-root`: o primeiro também vai para o menu, e só o último fica à vista.
   */
  overflow?: 'wrap' | 'menu' | 'menu-with-root'
  /** O nome do landmark de navegação. O padrão é "Breadcrumbs". */
  'aria-label'?: string
  /** Os `Breadcrumbs.Item`, do mais alto da hierarquia até a página atual. */
  children: ReactNode
}

type ItemElement = ReactElement<ItemProps>

/** O caminho até a página atual, com um link para cada nível acima dela. */
export function Breadcrumbs({ overflow = 'wrap', 'aria-label': label = 'Breadcrumbs', children }: BreadcrumbsProps) {
  const items = flattenChildren(children).filter(isValidElement) as ItemElement[]
  const nav = useRef<HTMLElement>(null)
  const list = useRef<HTMLOListElement>(null)
  const [collapsed, setCollapsed] = useState(false)
  const [check, setCheck] = useState(0)
  const navigate = useNavigate()
  const canCollapse = overflow !== 'wrap' && items.length > 2

  // A cada mudança de largura, tenta de novo com tudo à vista: só estoura quem realmente não cabe.
  useLayoutEffect(() => {
    const node = nav.current
    if (!node || !canCollapse) return
    const observer = new ResizeObserver(() => {
      setCollapsed(false)
      setCheck((n) => n + 1)
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [canCollapse])

  // A medida é feita na hora, antes de pintar: se a lista é mais larga que a caixa, os itens passam para o menu.
  useLayoutEffect(() => {
    const node = list.current
    if (!canCollapse || collapsed || !node) return
    if (node.scrollWidth > node.clientWidth) setCollapsed(true)
  }, [canCollapse, collapsed, check, items.length])

  const hiddenFrom = overflow === 'menu-with-root' ? 0 : 1
  const showMenu = canCollapse && collapsed
  const menuItems = showMenu ? items.slice(hiddenFrom, items.length - 1) : []
  const visible = showMenu ? [...items.slice(0, hiddenFrom), ...items.slice(items.length - 1)] : items

  const go = (item: ItemElement) => {
    if (item.props.to !== undefined) navigate(item.props.to)
    else if (item.props.href !== undefined) window.location.assign(item.props.href)
  }

  const separator = <ChevronRight className="breadcrumbs__separator" aria-hidden="true" />

  const menu = (
    <li className="breadcrumbs__item" key="overflow">
      {hiddenFrom > 0 && separator}
      <ActionMenu>
        <ActionMenu.Anchor>
          <IconButton icon={Ellipsis} variant="ghost" size="sm" aria-label="Show more breadcrumbs" />
        </ActionMenu.Anchor>
        <ActionMenu.Overlay aria-label="More breadcrumbs">
          {menuItems.map((item, index) => (
            <ActionList.Item key={index} onSelect={() => go(item)}>
              {item.props.children}
            </ActionList.Item>
          ))}
        </ActionMenu.Overlay>
      </ActionMenu>
    </li>
  )

  const rendered: ReactNode[] = []
  visible.forEach((item, index) => {
    // O menu entra no lugar dos itens escondidos: depois do primeiro, ou no começo.
    if (showMenu && index === hiddenFrom) rendered.push(menu)
    rendered.push(
      <li key={index} className="breadcrumbs__item">
        {(index > 0 || (showMenu && hiddenFrom === 0)) && separator}
        {item}
      </li>,
    )
  })

  return (
    <nav ref={nav} className="breadcrumbs" aria-label={label}>
      <ol ref={list} className={`breadcrumbs__list${overflow === 'wrap' ? '' : ' breadcrumbs__list--nowrap'}`}>
        {rendered}
      </ol>
    </nav>
  )
}

Breadcrumbs.Item = Item
