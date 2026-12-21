import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChartPie, CreditCard, House, Landmark, Receipt, Target } from 'lucide-react'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import { SearchField } from '../../molecules/SearchField/SearchField.tsx'
import { AppShell } from './AppShell.tsx'

const onAdd = fn()

const destinations = [
  { to: '/', icon: House, name: 'Home' },
  { to: '/entries', icon: Receipt, name: 'Entries' },
  { to: '/accounts', icon: Landmark, name: 'Accounts' },
  { to: '/cards', icon: CreditCard, name: 'Cards' },
  { to: '/goals', icon: Target, name: 'Goals' },
  { to: '/reports', icon: ChartPie, name: 'Reports' },
]

function Example({ count, action }: { count: number; action: boolean }) {
  const [query, setQuery] = useState('')
  const { pathname } = useLocation()
  return (
    <AppShell>
      <AppShell.Header>
        <AppShell.Search label="Search entries">
          <SearchField label="Find an entry" value={query} onChange={setQuery} />
        </AppShell.Search>
      </AppShell.Header>
      <AppShell.Nav>
        {action && <AppShell.NavAction onClick={onAdd}>New entry</AppShell.NavAction>}
        {destinations.slice(0, count).map(({ to, icon, name }) => (
          <AppShell.NavItem key={to} to={to} icon={icon}>
            {name}
          </AppShell.NavItem>
        ))}
      </AppShell.Nav>
      <AppShell.Main>
        <h1>Page {pathname}</h1>
      </AppShell.Main>
    </AppShell>
  )
}

const meta = {
  title: 'Tests/AppShell',
  component: Example,
  args: { count: 6, action: true },
  parameters: { layout: 'fullscreen' },
  beforeEach: () => void onAdd.mockClear(),
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

const phone = { viewport: { value: 'sm', isRotated: false } }
const nav = () => within(screen.getByRole('navigation', { name: 'Main' }))

export const SkipLinkGoesToTheContent: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: 'Skip to content' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('main')).toHaveFocus()
  },
}

export const OnADesktopEverythingIsInTheSidebar: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(nav().getAllByRole('link')).toHaveLength(6)
    await expect(canvas.getByRole('searchbox', { name: 'Find an entry' })).toBeVisible()
    await userEvent.click(nav().getByRole('button', { name: 'New entry' }))
    await expect(onAdd).toHaveBeenCalledTimes(1)
    await userEvent.click(nav().getByRole('link', { name: 'Goals' }))
    await expect(canvas.getByRole('heading', { name: 'Page /goals' })).toBeVisible()
    await expect(nav().getByRole('link', { name: 'Goals' })).toHaveAttribute('aria-current', 'page')
    await expect(nav().getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')
  },
}

export const OnATabletTheIconsKeepTheirNames: Story = {
  globals: { viewport: { value: 'md', isRotated: false } },
  play: async ({ userEvent }) => {
    await waitFor(() => expect(screen.getByRole('navigation')).toHaveClass('app-shell__nav--rail'))
    await expect(nav().getAllByRole('link')).toHaveLength(6)
    await expect(nav().getByRole('link', { name: 'Cards' })).toBeVisible()
    await userEvent.click(nav().getByRole('button', { name: 'New entry' }))
    await expect(onAdd).toHaveBeenCalledTimes(1)
  },
}

export const OnAPhoneTheRestGoesToMore: Story = {
  globals: phone,
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(nav().getAllByRole('link')).toHaveLength(3))
    // Cinco lugares, com a ação no meio.
    const places = [...screen.getByRole('navigation').querySelectorAll('.app-shell__item, .app-shell__action')].map((place) => place.getAttribute('aria-label') ?? place.textContent)
    await expect(places).toEqual(['Home', 'Entries', 'New entry', 'Accounts', 'More'])
    await userEvent.click(nav().getByRole('button', { name: 'More' }))
    await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Goals' })).toBeVisible())
    await userEvent.click(screen.getByRole('menuitem', { name: 'Goals' }))
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument())
    await expect(canvas.getByRole('heading', { name: 'Page /goals' })).toBeVisible()
    await expect(nav().getByRole('button', { name: 'More' })).toHaveClass('active')
  },
}

export const OnAPhoneFiveDestinationsFitWithoutMore: Story = {
  globals: phone,
  args: { count: 5, action: false },
  play: async () => {
    await waitFor(() => expect(screen.getByRole('navigation')).toHaveClass('app-shell__nav--bar'))
    await expect(nav().getAllByRole('link')).toHaveLength(5)
    await expect(nav().queryByRole('button')).not.toBeInTheDocument()
  },
}

export const OnAPhoneTheSearchOpensFullScreen: Story = {
  globals: phone,
  play: async ({ canvas, userEvent }) => {
    const trigger = await canvas.findByRole('button', { name: 'Search entries' })
    await userEvent.click(trigger)
    await waitFor(() => expect(screen.getByRole('searchbox', { name: 'Find an entry' })).toHaveFocus())
    await userEvent.keyboard('rent')
    await expect(screen.getByRole('searchbox')).toHaveValue('rent')
    await userEvent.click(screen.getByRole('button', { name: /^Close/ }))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}
