import { NavLink } from 'react-router-dom'
import './PageTabs.scss'

export type PageTab = {
  label: string
  to: string
  /** Só fica ativa na rota exata. Use na primeira aba, que é prefixo das outras. */
  end?: boolean
}

type PageTabsProps = {
  items: PageTab[]
  /** Nome da navegação, lido por leitores de tela. */
  label: string
}

/** Abas que são páginas: cada uma é uma rota, então dá para linkar e voltar com o navegador. */
export function PageTabs({ items, label }: PageTabsProps) {
  return (
    <nav className="page-tabs" aria-label={label}>
      {items.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.end} className="page-tabs__tab">
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}
