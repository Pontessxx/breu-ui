import { ArrowLeftRight, LayoutDashboard, PiggyBank, Wallet } from 'lucide-react'
import { Outlet, Route, Routes } from 'react-router-dom'
import { Container } from '../../../components/atoms/Container/Container.tsx'
import { PageHeader } from '../../../components/organisms/PageHeader/PageHeader.tsx'
import { AppShell } from '../../../components/templates/AppShell/AppShell.tsx'

const destinations = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/activity', label: 'Activity', icon: ArrowLeftRight },
  { to: '/goals', label: 'Goals', icon: PiggyBank },
]

// The frame stays in place. Only what is in `Outlet` changes with the address.
function Layout() {
  return (
    <AppShell>
      <AppShell.Header>
        <Wallet aria-hidden="true" />
        <strong>Finances</strong>
      </AppShell.Header>
      <AppShell.Nav>
        {destinations.map((item) => (
          <AppShell.NavItem key={item.to} to={item.to} icon={item.icon}>
            {item.label}
          </AppShell.NavItem>
        ))}
      </AppShell.Nav>
      <AppShell.Main>
        <Container>
          <Outlet />
        </Container>
      </AppShell.Main>
    </AppShell>
  )
}

// Stands in for your pages.
function Page({ title }: { title: string }) {
  return (
    <PageHeader>
      <PageHeader.Title>{title}</PageHeader.Title>
    </PageHeader>
  )
}

export function AppShellRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Page title="Overview" />} />
        <Route path="activity" element={<Page title="Activity" />} />
        <Route path="goals" element={<Page title="Goals" />} />
      </Route>
    </Routes>
  )
}
