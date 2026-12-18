import { Link } from 'react-router-dom'
import { Logo } from '../../atoms/Logo/Logo.tsx'
import { UnderlineNav } from '../../molecules/UnderlineNav/UnderlineNav.tsx'
import { ThemeToggle } from '../../molecules/ThemeToggle/ThemeToggle.tsx'
import './Header.scss'

export function Header() {
  return (
    <header className="header">
      <Link className="header__brand" to="/">
        <Logo />
        Breu
      </Link>
      <div className="header__nav">
        <UnderlineNav aria-label="Sections">
          <UnderlineNav.Item to="/components" end={false}>Components</UnderlineNav.Item>
          <UnderlineNav.Item to="/patterns" end={false}>UI Patterns</UnderlineNav.Item>
          <UnderlineNav.Item to="/scenario-patterns" end={false}>Scenario Patterns</UnderlineNav.Item>
          <UnderlineNav.Item to="/hooks" end={false}>Hooks</UnderlineNav.Item>
        </UnderlineNav>
      </div>
      <div className="header__actions">
        <ThemeToggle />
      </div>
    </header>
  )
}
