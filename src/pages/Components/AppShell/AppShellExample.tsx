import { useState } from 'react'
import { ArrowLeftRight, Bell, LayoutDashboard, PiggyBank, Plus, Settings, User, Wallet } from 'lucide-react'
import { IconButton } from '../../../components/atoms/IconButton/IconButton.tsx'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Container } from '../../../components/atoms/Container/Container.tsx'
import { Stack } from '../../../components/atoms/Stack/Stack.tsx'
import { SearchField } from '../../../components/molecules/SearchField/SearchField.tsx'
import { StatCard } from '../../../components/molecules/StatCard/StatCard.tsx'
import { PageHeader } from '../../../components/organisms/PageHeader/PageHeader.tsx'
import { AppShell } from '../../../components/templates/AppShell/AppShell.tsx'

/** Um app inteiro, só com componentes do Breu. Também é a página que os exemplos da documentação mostram. */
export function AppShellExample() {
  const base = '/examples/appshell'
  const [query, setQuery] = useState('')
  return (
    <AppShell>
      <AppShell.Header>
        <Wallet aria-hidden="true" />
        <strong>Finances</strong>
        <AppShell.Search label="Search transactions">
          <SearchField label="Search transactions" placeholder="Search transactions" value={query} onChange={setQuery} />
        </AppShell.Search>
        <span style={{ marginInlineStart: 'auto' }}>
          <IconButton icon={Bell} variant="ghost" aria-label="Notifications" />
        </span>
      </AppShell.Header>
      <AppShell.Nav>
        <AppShell.NavAction>New entry</AppShell.NavAction>
        <AppShell.NavItem to={base} icon={LayoutDashboard} end>
          Overview
        </AppShell.NavItem>
        <AppShell.NavItem to={`${base}/transactions`} icon={ArrowLeftRight}>
          Activity
        </AppShell.NavItem>
        <AppShell.NavItem to={`${base}/goals`} icon={PiggyBank}>
          Goals
        </AppShell.NavItem>
        <AppShell.NavItem to={`${base}/profile`} icon={User}>
          Profile
        </AppShell.NavItem>
        <AppShell.NavItem to={`${base}/settings`} icon={Settings}>
          Settings
        </AppShell.NavItem>
      </AppShell.Nav>
      <AppShell.Main>
        <Container>
          <Stack gap="lg">
            <PageHeader>
              <PageHeader.Context>December 2026</PageHeader.Context>
              <PageHeader.Title>Overview</PageHeader.Title>
              <PageHeader.Actions>
                <Button variant="primary" leadingVisual={Plus}>
                  New transaction
                </Button>
              </PageHeader.Actions>
            </PageHeader>
            <StatCard.Group>
              <StatCard>
                <StatCard.Label icon={Wallet}>Current balance</StatCard.Label>
                <StatCard.Value>R$18,420</StatCard.Value>
                <StatCard.Delta trend="up" value="+12.4%">
                  vs. November
                </StatCard.Delta>
              </StatCard>
              <StatCard>
                <StatCard.Label icon={PiggyBank}>Saved</StatCard.Label>
                <StatCard.Value>R$3,585</StatCard.Value>
                <StatCard.Delta trend="up" value="+8%">
                  vs. November
                </StatCard.Delta>
              </StatCard>
            </StatCard.Group>
          </Stack>
        </Container>
      </AppShell.Main>
    </AppShell>
  )
}
