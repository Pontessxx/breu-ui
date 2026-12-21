import { Ellipsis, type LucideIcon } from 'lucide-react'
import { isValidElement, useCallback, useLayoutEffect, useRef, useState } from 'react'
import type { ReactElement, ReactNode } from 'react'
import { matchPath, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { IconButton } from '../../atoms/IconButton/IconButton.tsx'
import { ActionList } from '../ActionList/ActionList.tsx'
import { ActionMenu } from '../ActionMenu/ActionMenu.tsx'

import { flattenChildren } from '../../../utils/children.ts'
import { watchItemWidths } from '../../../utils/watchItemWidths.ts'
import './UnderlineNav.scss'

type ItemProps = {
  /** The label. Use the title of the view. In the overflow menu, only text fits. */
  children: string
  /** For the application's router. The item sets `aria-current="page"` by itself when the route is its own. */
  to?: string
  /** For a regular link. Here the current page is marked with `aria-current`. */
  href?: string
  /** The current page of a regular link. Use `"location"` for the current place within the page. */
  'aria-current'?: 'page' | 'location'
  /** Only active on the exact route. Pass `false` to stay active on child routes too. */
  end?: boolean
  /** A number next to the label, such as the open requests. */
  counter?: number | string
  /** An icon before the label. Either every item has one, or none does. */
  leadingVisual?: LucideIcon
}

/** A view. It is a link: each item leads to a URL. */
function Item({ children, to, href, 'aria-current': current, end = true, counter, leadingVisual: Icon }: ItemProps) {
  const content = (
    <>
      {Icon && <Icon className="underline-nav__icon" aria-hidden="true" />}
      {children}
      {counter !== undefined && <span className="underline-nav__counter">{counter}</span>}
    </>
  )
  if (to !== undefined) {
    return (
      <NavLink className="underline-nav__link" to={to} end={end}>
        {content}
      </NavLink>
    )
  }
  return (
    <a className="underline-nav__link" href={href} aria-current={current}>
      {content}
    </a>
  )
}

type UnderlineNavProps = {
  /** The name of the navigation landmark. It has to be unique on the page. */
  'aria-label': string
  /** The `UnderlineNav.Item` elements. */
  children: ReactNode
}

type ItemElement = ReactElement<ItemProps>

/** Related views, in a row, with a line under the current one. Items that do not fit move to a "…" menu. */
export function UnderlineNav({ 'aria-label': label, children }: UnderlineNavProps) {
  const items = flattenChildren(children).filter(isValidElement) as ItemElement[]
  const list = useRef<HTMLUListElement>(null)
  const [hidden, setHidden] = useState(0)
  const [check, setCheck] = useState(0)
  // Com o menu aberto, medir o fecharia na cara de quem o usa: a medida espera ele fechar.
  const menuOpen = useRef(false)
  const pending = useRef(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  // A cada mudança de largura, tenta de novo com tudo à vista: só estoura quem realmente não cabe.
  const measure = useCallback(() => {
    pending.current = menuOpen.current
    if (menuOpen.current) return
    setHidden(0)
    setCheck((n) => n + 1)
  }, [])
  useLayoutEffect(() => {
    const node = list.current
    if (!node) return
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    // Um item que cresce sem a lista mudar, como um contador, também pede medida. O "…" fica de fora.
    const stopItems = watchItemWidths(node, ':scope > li:not(:last-child)', measure)
    // Quando a fonte termina de carregar, os itens mudam de largura sem a lista mudar: mede de novo.
    let active = true
    void document.fonts?.ready.then(() => {
      if (active) measure()
    })
    return () => {
      active = false
      observer.disconnect()
      stopItems()
    }
  }, [measure])
  const onMenuChange = (open: boolean) => {
    menuOpen.current = open
    if (!open && pending.current) measure()
  }

  // Medido na hora, antes de pintar: se o último item passa da borda, mais um vai para o menu.
  useLayoutEffect(() => {
    const node = list.current
    const last = node?.querySelector<HTMLElement>(':scope > li:nth-last-child(1 of :not([hidden]))')
    if (!node || !last || hidden >= items.length - 1) return
    if (last.offsetLeft + last.offsetWidth > node.clientWidth) setHidden(hidden + 1)
  }, [hidden, check, items.length])

  const isCurrent = (item: ItemElement) =>
    item.props.to !== undefined
      ? matchPath({ path: item.props.to, end: item.props.end ?? true }, pathname) !== null
      : item.props['aria-current'] !== undefined

  // Os últimos vão para o menu, mas a página atual nunca some: ela troca de lugar com o último que ficou à vista.
  let visible = items.slice(0, items.length - hidden)
  let overflow = items.slice(items.length - hidden)
  const current = overflow.find(isCurrent)
  if (current && visible.length > 0) {
    const swapped = visible[visible.length - 1]
    visible = [...visible.slice(0, -1), current]
    overflow = [swapped, ...overflow.filter((item) => item !== current)]
  }

  const go = (item: ItemElement) => {
    if (item.props.to !== undefined) navigate(item.props.to)
    else if (item.props.href !== undefined) window.location.assign(item.props.href)
  }

  return (
    <nav className="underline-nav" aria-label={label}>
      <ul ref={list} className="underline-nav__list">
        {visible.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
        {/* Escondido, e não fora da página: ao medir de novo, o botão não perde o foco. */}
        <li hidden={overflow.length === 0}>
          <ActionMenu onOpenChange={onMenuChange}>
            <ActionMenu.Anchor>
              <IconButton icon={Ellipsis} variant="ghost" size="sm" aria-label={`More ${label} items`} />
            </ActionMenu.Anchor>
            <ActionMenu.Overlay aria-label={`More ${label} items`}>
              {overflow.map((item, index) => (
                <ActionList.Item key={index} onSelect={() => go(item)}>
                  {item.props.counter !== undefined ? `${item.props.children} (${item.props.counter})` : item.props.children}
                </ActionList.Item>
              ))}
            </ActionMenu.Overlay>
          </ActionMenu>
        </li>
      </ul>
    </nav>
  )
}

UnderlineNav.Item = Item
