import type { Meta, StoryObj } from '@storybook/react-vite'
import { useLocation } from 'react-router-dom'
import { expect, screen, waitFor } from 'storybook/test'
import { UnderlineNav } from './UnderlineNav.tsx'

const Where = () => <output>{useLocation().pathname}</output>

const meta = {
  title: 'Tests/UnderlineNav',
  parameters: { route: '/summary' },
  render: () => (
    <div data-testid="frame" style={{ width: '18rem' }}>
      <UnderlineNav aria-label="Account">
        <UnderlineNav.Item to="/summary">Summary</UnderlineNav.Item>
        <UnderlineNav.Item to="/transactions">Transactions</UnderlineNav.Item>
        <UnderlineNav.Item to="/statements" counter={4}>Statements</UnderlineNav.Item>
        <UnderlineNav.Item href="#help">Help</UnderlineNav.Item>
      </UnderlineNav>
      <Where />
    </div>
  ),
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

type User = Parameters<NonNullable<Story['play']>>[0]['userEvent']

const openMenu = async (userEvent: User) => {
  await userEvent.click(await screen.findByRole('button', { name: 'More Account items' }))
  await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Statements (4)' })).toBeVisible())
}

export const TheMenuLeadsToTheHiddenViews: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('link', { name: 'Summary' })).toHaveAttribute('aria-current', 'page')
    await openMenu(userEvent)
    await userEvent.click(screen.getByRole('menuitem', { name: 'Statements (4)' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('/statements')
    // A página atual nunca fica escondida: troca de lugar com uma que estava à vista.
    await expect(await canvas.findByRole('link', { name: /Statements/ })).toHaveAttribute('aria-current', 'page')
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument())
  },
}

export const ARegularLinkInTheMenuWorksToo: Story = {
  beforeEach: () => () => history.replaceState(history.state, '', location.pathname + location.search),
  play: async ({ userEvent }) => {
    await openMenu(userEvent)
    await userEvent.click(screen.getByRole('menuitem', { name: 'Help' }))
    await waitFor(() => expect(location.hash).toBe('#help'))
  },
}

export const AResizeDoesNotCloseTheMenuNorLoseFocus: Story = {
  play: async ({ canvas, userEvent }) => {
    const frame = canvas.getByTestId('frame')
    await openMenu(userEvent)
    frame.style.width = '17rem'
    await new Promise((resolve) => setTimeout(resolve, 200))
    await expect(screen.getByRole('menuitem', { name: 'Statements (4)' })).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(canvas.getByRole('button', { name: 'More Account items' })).toHaveFocus())
    frame.style.width = '16rem'
    await new Promise((resolve) => setTimeout(resolve, 200))
    await expect(canvas.getByRole('button', { name: 'More Account items' })).toHaveFocus()
    // Com espaço para todos, o "…" some e as páginas voltam.
    frame.style.width = '60rem'
    await waitFor(() => expect(canvas.getByRole('link', { name: 'Help' })).toBeVisible())
    await expect(canvas.queryByRole('button', { name: 'More Account items' })).not.toBeInTheDocument()
  },
}
