import { Ellipsis, type LucideIcon } from 'lucide-react'
import { isValidElement, useLayoutEffect, useRef, useState } from 'react'
import type { ReactElement, ReactNode } from 'react'
import { matchPath, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { IconButton } from '../../atoms/IconButton/IconButton.tsx'
import { ActionList } from '../ActionList/ActionList.tsx'
import { ActionMenu } from '../ActionMenu/ActionMenu.tsx'
import { flattenChildren } from '../../../utils/children.ts'
import './UnderlineNav.scss'

type ItemProps = {
  /** O rótulo. Use o título da vista. No menu de estouro, só texto cabe. */
  children: string
  /** Para o roteador da aplicação. O item marca `aria-current="page"` sozinho quando a rota é a dele. */
  to?: string
  /** Para um link comum. Aqui a marca da página atual é com `aria-current`. */
  href?: string
  /** A página atual de um link comum. Use `"location"` para o lugar atual dentro da página. */
  'aria-current'?: 'page' | 'location'
  /** Só ativo na rota exata. Passe `false` para ficar ativo também nas rotas filhas. */
  end?: boolean
  /** Um número ao lado do rótulo, como os pedidos em aberto. */
  counter?: number | string
  /** Um ícone antes do rótulo. Ou todos os itens têm, ou nenhum. */
  leadingVisual?: LucideIcon
}

/** Uma vista. É um link: cada item leva a uma URL. */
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
  /** O nome do landmark de navegação. Precisa ser único na página. */
  'aria-label': string
  /** Os `UnderlineNav.Item`. */
  children: ReactNode
}

type ItemElement = ReactElement<ItemProps>

/** Vistas relacionadas, em linha, com um traço sob a atual. Os itens que não cabem vão para um menu "…". */
export function UnderlineNav({ 'aria-label': label, children }: UnderlineNavProps) {
  const items = flattenChildren(children).filter(isValidElement) as ItemElement[]
  const list = useRef<HTMLUListElement>(null)
  const [hidden, setHidden] = useState(0)
  const [check, setCheck] = useState(0)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  // A cada mudança de largura, tenta de novo com tudo à vista: só estoura quem realmente não cabe.
  useLayoutEffect(() => {
    const node = list.current
    if (!node) return
    const observer = new ResizeObserver(() => {
      setHidden(0)
      setCheck((n) => n + 1)
    })
    observer.observe(node)
    // Quando a fonte termina de carregar, os itens mudam de largura sem a lista mudar: mede de novo.
    let active = true
    void document.fonts?.ready.then(() => {
      if (!active) return
      setHidden(0)
      setCheck((n) => n + 1)
    })
    return () => {
      active = false
      observer.disconnect()
    }
  }, [])

  // Medido na hora, antes de pintar: se o último item passa da borda, mais um vai para o menu.
  useLayoutEffect(() => {
    const node = list.current
    const last = node?.lastElementChild as HTMLElement | null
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
        {overflow.length > 0 && (
          <li>
            <ActionMenu>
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
        )}
      </ul>
    </nav>
  )
}

UnderlineNav.Item = Item
