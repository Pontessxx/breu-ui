import { Link } from 'react-router-dom'
import { Logo } from '../../atoms/Logo/Logo.tsx'
import './Header.scss'

export function Header() {
  return (
    <header className="header">
      <Link className="header__brand" to="/">
        <Logo />
        Breu
      </Link>
    </header>
  )
}
