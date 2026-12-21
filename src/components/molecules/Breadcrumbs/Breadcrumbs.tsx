import { ChevronRight, Ellipsis } from 'lucide-react'
import { isValidElement, useCallback, useLayoutEffect, useRef, useState } from 'react'
import type { ReactElement, ReactNode } from 'react'
import { Link, useNavigate, type To } from 'react-router-dom'
import { IconButton } from '../../atoms/IconButton/IconButton.tsx'
import { ActionList } from '../ActionList/ActionList.tsx'
import { ActionMenu } from '../ActionMenu/ActionMenu.tsx'

import { flattenChildren } from '../../../utils/children.ts'
import { watchItemWidths } from '../../../utils/watchItemWidths.ts'
import './Breadcrumbs.scss'

type ItemProps = {
  /** The item's text. Use the same text as the page title. In the overflow menu, only text fits. */
  children: string
  /** For the application's router. */
  to?: To
  /** For a regular link. */
  href?: string
  /** The current page. Marks the link with `aria-current="page"`. Do this on the last item. */
  selected?: boolean
}

/**
 * One level of the path. With `to` or `href` it becomes a link. With neither, it becomes text, such as the name of a section
 * that has no page of its own.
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
   * What to do when the items do not fit. `wrap`: they wrap to a new line. `menu`: the middle ones move to a "…" menu, and the first
   * and last stay visible. `menu-with-root`: the first one moves to the menu too, and only the last stays visible.
   */
  overflow?: 'wrap' | 'menu' | 'menu-with-root'
  /** The name of the navigation landmark. Defaults to "Breadcrumbs". */
  'aria-label'?: string
  /** The `Breadcrumbs.Item` elements, from the top of the hierarchy to the current page. */
  children: ReactNode
}

type ItemElement = ReactElement<ItemProps>

/** The path to the current page, with a link for each level above it. */
export function Breadcrumbs({ overflow = 'wrap', 'aria-label': label = 'Breadcrumbs', children }: BreadcrumbsProps) {
  const items = flattenChildren(children).filter(isValidElement) as ItemElement[]
  const nav = useRef<HTMLElement>(null)
  const list = useRef<HTMLOListElement>(null)
  const [collapsed, setCollapsed] = useState(false)
  const [check, setCheck] = useState(0)
  const navigate = useNavigate()
  const canCollapse = overflow !== 'wrap' && items.length > 2

  // Com o menu aberto, medir o fecharia na cara de quem o usa: a medida espera ele fechar.
  const menuOpen = useRef(false)
  const pending = useRef(false)
  // Medir mostra tudo de novo por um instante e o "…" sai da tela: se ele tinha o foco, recebe de volta no fim.
  const refocus = useRef(false)

  // A cada mudança de tamanho, tenta de novo com tudo à vista: só estoura quem realmente não cabe.
  const retry = useCallback(() => {
    pending.current = menuOpen.current
    if (menuOpen.current) return
    // Vale o foco no "…" e o foco ainda no menu que acabou de fechar, que voltaria para o "…".
    const active = document.activeElement
    refocus.current ||= !!active && (active.classList.contains('breadcrumbs__more') || !!active.closest('[role="menu"]'))
    setCollapsed(false)
    setCheck((n) => n + 1)
  }, [])
  useLayoutEffect(() => {
    const node = nav.current
    if (!node || !canCollapse) return
    const observer = new ResizeObserver(retry)
    observer.observe(node)
    // Os itens também: um texto que muda ou a fonte que termina de carregar os alarga sem a caixa mudar.
    const stopItems = watchItemWidths(node, '.breadcrumbs__item', retry)
    let active = true
    void document.fonts?.ready.then(() => {
      if (active) retry()
    })
    return () => {
      active = false
      observer.disconnect()
      stopItems()
    }
  }, [canCollapse, retry])
  const onMenuChange = (open: boolean) => {
    menuOpen.current = open
    if (!open && pending.current) retry()
  }

  // A medida é feita na hora, antes de pintar: se a lista é mais larga que a caixa, os itens passam para o menu.
  useLayoutEffect(() => {
    const node = list.current
    if (!canCollapse || !node) return
    if (!collapsed && node.scrollWidth > node.clientWidth) {
      setCollapsed(true)
      return
    }
    // A medida terminou: o foco volta ao "…" ou, se ele sumiu porque tudo coube, vai para o primeiro link.
    if (refocus.current) {
      refocus.current = false
      const target = node.querySelector<HTMLElement>('.breadcrumbs__more') ?? node.querySelector<HTMLElement>('a')
      target?.focus()
    }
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
      <ActionMenu onOpenChange={onMenuChange}>
        <ActionMenu.Anchor>
          <IconButton className="breadcrumbs__more" icon={Ellipsis} variant="ghost" size="sm" aria-label="Show more breadcrumbs" />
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
