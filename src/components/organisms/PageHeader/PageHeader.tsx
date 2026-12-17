import { ArrowLeft } from 'lucide-react'
import type { HTMLAttributes, ReactNode } from 'react'
import { Link, type To } from 'react-router-dom'
import type { Visual } from '../../atoms/Button/Button.tsx'
import './PageHeader.scss'

type PageHeaderProps = HTMLAttributes<HTMLElement> & {
  /** `ParentLink`, `Context`, `Title`, `Description`, `Actions` e `Navigation`. Só `Title` é obrigatório. */
  children: ReactNode
  /** Uma linha embaixo. Não use com `Navigation`, que já tem a sua. */
  border?: boolean
}

/** O topo de uma página: onde a pessoa está e o que pode fazer. */
export function PageHeader({ children, border = false, className = '', ...props }: PageHeaderProps) {
  return (
    <header {...props} className={`page-header${border ? ' page-header--border' : ''} ${className}`.trim()}>
      <div className="page-header__grid">{children}</div>
    </header>
  )
}

/** O caminho de volta, para a página de cima. */
function ParentLink({ to, children }: { to: To; children: ReactNode }) {
  return (
    <Link className="page-header__parent" to={to}>
      <ArrowLeft aria-hidden="true" />
      {children}
    </Link>
  )
}

/** Uma legenda acima do título, como o período dos dados. */
function Context({ children }: { children: ReactNode }) {
  return <p className="page-header__context">{children}</p>
}

type TitleProps = HTMLAttributes<HTMLHeadingElement> & {
  /** O nível certo para a página. Uma página tem um `h1`. */
  as?: 'h1' | 'h2' | 'h3'
  /** `lg` é o título de página do DS. */
  size?: 'sm' | 'md' | 'lg'
  /** Ícone antes do título. É decorativo. */
  leadingVisual?: Visual
  /** Depois do título, como uma `Label` com a situação. Fica fora do cabeçalho. */
  trailingVisual?: ReactNode
}

function Title({ as: Heading = 'h1', size = 'lg', leadingVisual: Icon, trailingVisual, className = '', children, ...props }: TitleProps) {
  return (
    <div className={`page-header__title-area page-header__title-area--${size}`}>
      {Icon && <Icon className="page-header__visual" aria-hidden="true" />}
      <Heading {...props} className={`page-header__title ${className}`.trim()}>
        {children}
      </Heading>
      {trailingVisual}
    </div>
  )
}

function Description({ children }: { children: ReactNode }) {
  return <p className="page-header__description">{children}</p>
}

/** As ações da página. Uma principal, no máximo. */
function Actions({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`page-header__actions ${className}`.trim()} />
}

/** As vistas da página, em geral uma `UnderlineNav`. */
function Navigation({ children }: { children: ReactNode }) {
  return <div className="page-header__navigation">{children}</div>
}

PageHeader.ParentLink = ParentLink
PageHeader.Context = Context
PageHeader.Title = Title
PageHeader.Description = Description
PageHeader.Actions = Actions
PageHeader.Navigation = Navigation
