import { Link } from 'react-router-dom'
import { Logo } from '../../atoms/Logo/Logo.tsx'
import { UnderlineTabs } from '../../molecules/UnderlineTabs/UnderlineTabs.tsx'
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
        <UnderlineTabs aria-label="Sections">
          <UnderlineTabs.Item to="/components" end={false}>Components</UnderlineTabs.Item>
          <UnderlineTabs.Item to="/patterns" end={false}>UI Patterns</UnderlineTabs.Item>
          <UnderlineTabs.Item to="/scenario-patterns" end={false}>Scenario Patterns</UnderlineTabs.Item>
          <UnderlineTabs.Item to="/hooks" end={false}>Hooks</UnderlineTabs.Item>
        </UnderlineTabs>
      </div>
      <div className="header__actions">
        <ThemeToggle />
      </div>
    </header>
  )
}
