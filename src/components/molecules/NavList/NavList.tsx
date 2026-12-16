import { ChevronDown } from 'lucide-react'
import { Children, createContext, isValidElement, useContext, useId, useState } from 'react'
import type { ReactElement, ReactNode } from 'react'
import { NavLink, useLocation, type To } from 'react-router-dom'
import { NavListContext } from './NavListContext.ts'
import './NavList.scss'

type NavListProps = {
  /** Nomeia a navegação. Se não houver um `NavList.Heading`, é obrigatório (ou `aria-labelledby`). */
  'aria-label'?: string
  'aria-labelledby'?: string
  /** `NavList.Heading`, `NavList.Group`, `NavList.Item` e `NavList.Divider`. */
  children: ReactNode
}

/**
 * Uma lista vertical de links de navegação, como o menu lateral de um site. Sempre tem um nome: o `NavList.Heading`
 * (a forma mais simples), um `aria-label` ou um `aria-labelledby`.
 */
export function NavList({ 'aria-label': label, 'aria-labelledby': labelledBy, children }: NavListProps) {
  const headingId = useId()
  const parts = Children.toArray(children)
  const heading = parts.find((part) => isValidElement(part) && part.type === Heading) as ReactElement<HeadingProps> | undefined
  const rest = parts.filter((part) => part !== heading)
  // Os títulos dos grupos ficam um nível abaixo do título da lista, ou em h3 se ela não tem um.
  const groupLevel = heading?.props.as === 'h3' ? 'h4' : 'h3'

  return (
    <NavListContext.Provider value={{ headingId, groupLevel }}>
      <nav className="nav-list" aria-label={label} aria-labelledby={label ? undefined : (labelledBy ?? (heading ? headingId : undefined))}>
        {heading}
        <ul className="nav-list__list">{rest}</ul>
      </nav>
    </NavListContext.Provider>
  )
}

type HeadingProps = {
  children: ReactNode
  /** O nível do título. O padrão é h2, e nunca h1. */
  as?: 'h2' | 'h3'
  /** Esconde o título só à vista. Ele continua nomeando a navegação para leitores de tela. */
  visuallyHidden?: boolean
}

/** O título que nomeia a navegação. Os títulos dos grupos ficam um nível abaixo dele. */
function Heading({ children, as: Tag = 'h2', visuallyHidden = false }: HeadingProps) {
  const ctx = useContext(NavListContext)
  return (
    <Tag id={ctx?.headingId} className={`nav-list__heading${visuallyHidden ? ' nav-list__hidden' : ''}`}>
      {children}
    </Tag>
  )
}

type GroupProps = {
  /** O título do grupo. Para um título com mais coisas dentro, como um link, use um `NavList.GroupHeading`. */
  title?: string
  className?: string
  children: ReactNode
}

/** Um conjunto de itens relacionados, com um título que nomeia a lista dele. */
function Group({ title, className = '', children }: GroupProps) {
  const id = useId()
  const parts = Children.toArray(children)
  const heading = parts.find((part) => isValidElement(part) && part.type === GroupHeading) as ReactElement<GroupHeadingProps> | undefined
  const items = parts.filter((part) => part !== heading)
  const titleNode = heading ?? (title ? <GroupHeading>{title}</GroupHeading> : null)

  return (
    <li className={`nav-list__group ${className}`.trim()}>
      <GroupIdContext.Provider value={id}>{titleNode}</GroupIdContext.Provider>
      <ul className="nav-list__list" aria-labelledby={titleNode ? id : undefined}>
        {items}
      </ul>
    </li>
  )
}

const GroupIdContext = createContext<string | undefined>(undefined)

type GroupHeadingProps = {
  children: ReactNode
  /** Muda o nível do título, que por padrão fica um abaixo do `NavList.Heading`. */
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  className?: string
}

/** O título de um `NavList.Group`. */
function GroupHeading({ children, as, className = '' }: GroupHeadingProps) {
  const ctx = useContext(NavListContext)
  const id = useContext(GroupIdContext)
  const Tag = as ?? ctx?.groupLevel ?? 'h3'
  return (
    <Tag id={id} className={`nav-list__group-heading ${className}`.trim()}>
      {children}
    </Tag>
  )
}

/** Uma linha entre dois conjuntos de itens. Use para agrupar à vista, não para separar item a item. */
function Divider() {
  return <li className="nav-list__divider" role="separator" />
}

/** Um ícone antes do texto. Decorativo: o texto do item precisa fazer sentido sem ele. */
function LeadingVisual({ children }: { children: ReactNode }) {
  return (
    <span className="nav-list__visual" aria-hidden="true">
      {children}
    </span>
  )
}

/** Algo depois do texto, como o ícone de um link externo. Decorativo. */
function TrailingVisual({ children }: { children: ReactNode }) {
  return (
    <span className="nav-list__visual nav-list__visual--trailing" aria-hidden="true">
      {children}
    </span>
  )
}

/** Os itens que abrem e fecham sob um `NavList.Item`. Só o item de cima alterna: ele deixa de ser um link. */
function SubNav({ children }: { children: ReactNode }) {
  return <>{children}</>
}

type ItemProps = {
  /** Para o roteador da aplicação. O item fica marcado como a página atual quando a rota é a dele. */
  to?: To
  /** Para um link comum. Marque a página atual com `aria-current`. */
  href?: string
  'aria-current'?: 'page' | 'step' | 'location' | 'date' | 'time' | boolean
  /** Só fica atual na rota exata. É o padrão: cada item é uma página, e uma página não contém a outra. */
  end?: boolean
  /** Com um `NavList.SubNav`, se começa aberto. Abre sozinho quando a rota atual é de um dos itens de dentro. */
  defaultOpen?: boolean
  /** Controla o estado aberto de fora, como numa busca que precisa mostrar tudo. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** O texto, mais `NavList.LeadingVisual`, `NavList.TrailingVisual` e, se houver, um `NavList.SubNav`. */
  children: ReactNode
}

const isType = (node: ReactNode, type: unknown) => isValidElement(node) && node.type === type

/** Um link da lista. Com um `NavList.SubNav` dentro, vira um botão que abre os links de baixo. */
function Item({ to, href, 'aria-current': ariaCurrent, end = true, defaultOpen, open: openProp, onOpenChange, children }: ItemProps) {
  const { pathname } = useLocation()
  const listId = useId()
  const parts = Children.toArray(children)
  const sub = parts.find((part) => isType(part, SubNav)) as ReactElement<{ children: ReactNode }> | undefined
  const content = parts.filter((part) => part !== sub)

  const subItems = sub ? (Children.toArray(sub.props.children).filter(isValidElement) as ReactElement<ItemProps>[]) : []
  const insideIsCurrent = subItems.some((item) => typeof item.props.to === 'string' && item.props.to === pathname)
  const [state, setState] = useState(defaultOpen ?? insideIsCurrent)
  const expanded = openProp ?? state

  if (sub) {
    return (
      <li className="nav-list__item-wrapper">
        <button
          type="button"
          className="nav-list__item nav-list__toggle"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => {
            setState(!expanded)
            onOpenChange?.(!expanded)
          }}
        >
          {content}
          <ChevronDown className="nav-list__chevron" aria-hidden="true" />
        </button>
        <ul id={listId} className="nav-list__sub" hidden={!expanded}>
          {subItems}
        </ul>
      </li>
    )
  }

  return (
    <li className="nav-list__item-wrapper">
      {to !== undefined ? (
        <NavLink to={to} end={end} className={({ isActive }) => `nav-list__item${isActive ? ' nav-list__item--current' : ''}`}>
          {content}
        </NavLink>
      ) : (
        <a href={href} aria-current={ariaCurrent} className={`nav-list__item${ariaCurrent ? ' nav-list__item--current' : ''}`}>
          {content}
        </a>
      )}
    </li>
  )
}

NavList.Heading = Heading
NavList.Group = Group
NavList.GroupHeading = GroupHeading
NavList.Divider = Divider
NavList.Item = Item
NavList.SubNav = SubNav
NavList.LeadingVisual = LeadingVisual
NavList.TrailingVisual = TrailingVisual
