import type { Meta, StoryObj } from '@storybook/react-vite'
import { useLocation } from 'react-router-dom'
import { expect, fn, screen, waitFor } from 'storybook/test'
import { TextInput } from '../../atoms/TextInput/TextInput.tsx'
import { UnderlineTabs } from './UnderlineTabs.tsx'
import { overflowOf } from '../../../stories/overflow.ts'

const Where = () => <output>{useLocation().pathname}</output>

type TabsArgs = { selectedIndex?: number; defaultSelectedIndex?: number; onSelect?: (index: number) => void }

const meta: Meta<TabsArgs> = {
  title: 'Tests/UnderlineTabs',
  parameters: { route: '/summary' },
}

export default meta
type Story = StoryObj<TabsArgs>

type User = Parameters<NonNullable<Story['play']>>[0]['userEvent']

// ---------- Links ----------

const links = (
  <div data-testid="frame" style={{ width: '18rem' }}>
    <UnderlineTabs aria-label="Account">
      <UnderlineTabs.Item to="/summary">Summary</UnderlineTabs.Item>
      <UnderlineTabs.Item to="/transactions">Transactions</UnderlineTabs.Item>
      <UnderlineTabs.Item to="/statements" counter={4}>Statements</UnderlineTabs.Item>
      <UnderlineTabs.Item href="#help">Help</UnderlineTabs.Item>
    </UnderlineTabs>
    <Where />
  </div>
)

const openMenu = async (userEvent: User) => {
  await userEvent.click(await screen.findByRole('button', { name: 'More Account items' }))
  await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Statements (4)' })).toBeVisible())
}

export const LinksAreANavigation: Story = {
  render: () => links,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('navigation', { name: 'Account' })).toBeVisible()
    await expect(canvas.queryByRole('tablist')).not.toBeInTheDocument()
  },
}

export const TheMenuLeadsToTheHiddenViews: Story = {
  render: () => links,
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
  render: () => links,
  beforeEach: () => () => history.replaceState(history.state, '', location.pathname + location.search),
  play: async ({ userEvent }) => {
    await openMenu(userEvent)
    await userEvent.click(screen.getByRole('menuitem', { name: 'Help' }))
    await waitFor(() => expect(location.hash).toBe('#help'))
  },
}

export const AResizeDoesNotCloseTheMenuNorLoseFocus: Story = {
  render: () => links,
  play: async ({ canvas, userEvent }) => {
    const frame = canvas.getByTestId('frame')
    await openMenu(userEvent)
    frame.style.width = '17rem'
    // Espera de propósito: o menu aberto não pode fechar com a mudança de largura.
    await new Promise((resolve) => setTimeout(resolve, 200))
    await expect(screen.getByRole('menuitem', { name: 'Statements (4)' })).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(canvas.getByRole('button', { name: 'More Account items' })).toHaveFocus())
    frame.style.width = '16rem'
    // Espera de propósito: o foco não pode sair do "…".
    await new Promise((resolve) => setTimeout(resolve, 200))
    await expect(canvas.getByRole('button', { name: 'More Account items' })).toHaveFocus()
    // Com espaço para todos, o "…" some e as páginas voltam.
    frame.style.width = '60rem'
    await waitFor(() => expect(canvas.getByRole('link', { name: 'Help' })).toBeVisible())
    await expect(canvas.queryByRole('button', { name: 'More Account items' })).not.toBeInTheDocument()
  },
}

/** Items that get wider without the bar changing, like a counter that grows, are measured again. */
export const ItemsThatWidenAreMeasuredAgain: Story = {
  render: () => (
    <div data-box style={{ width: '40rem' }}>
      <UnderlineTabs aria-label="Account">
        <UnderlineTabs.Item to="/summary">Summary</UnderlineTabs.Item>
        <UnderlineTabs.Item to="/transactions">Transactions</UnderlineTabs.Item>
        <UnderlineTabs.Item to="/statements" counter={4}>Statements</UnderlineTabs.Item>
        <UnderlineTabs.Item href="#help">Help</UnderlineTabs.Item>
      </UnderlineTabs>
    </div>
  ),
  play: async ({ canvasElement, canvas }) => {
    const box = canvasElement.querySelector<HTMLElement>('[data-box]')!
    // Em 40rem, tudo cabe.
    await expect(canvas.queryByRole('button', { name: 'More Account items' })).not.toBeInTheDocument()
    box.querySelectorAll<HTMLElement>('li a').forEach((link) => (link.style.paddingInline = '4rem'))
    await waitFor(() => expect(overflowOf(box, 'li').past).toEqual([]))
    await expect(canvas.getByRole('button', { name: 'More Account items' })).toBeVisible()
  },
}

// ---------- Tabs ----------

const tabs = (args: TabsArgs) => (
  <UnderlineTabs aria-label="Transactions" {...args}>
    <UnderlineTabs.Item counter={24}>All</UnderlineTabs.Item>
    <UnderlineTabs.Item>Income</UnderlineTabs.Item>
    <UnderlineTabs.Item>Expenses</UnderlineTabs.Item>
    <UnderlineTabs.Panel>
      <TextInput aria-label="Search" />
    </UnderlineTabs.Panel>
    <UnderlineTabs.Panel>Every income</UnderlineTabs.Panel>
    <UnderlineTabs.Panel>Every expense</UnderlineTabs.Panel>
  </UnderlineTabs>
)

export const ItemsWithoutAnAddressAreTabs: Story = {
  args: { onSelect: fn() },
  render: (args) => tabs(args),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('tablist', { name: 'Transactions' })).toBeVisible()
    await expect(canvas.queryByRole('navigation')).not.toBeInTheDocument()
    const all = canvas.getByRole('tab', { name: 'All 24' })
    await expect(all).toHaveAttribute('aria-selected', 'true')
    // Só o painel aberto existe para quem usa leitor de tela, e ele leva o nome da aba.
    const panel = canvas.getByRole('tabpanel')
    await expect(panel).toHaveAccessibleName('All 24')
    await expect(all).toHaveAttribute('aria-controls', panel.id)
  },
}

export const CanStartOnAnotherTab: Story = {
  render: () => tabs({ defaultSelectedIndex: 2 }),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('tab', { name: 'Expenses' })).toHaveAttribute('aria-selected', 'true')
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Every expense')
  },
}

export const ClickOpensThePanel: Story = {
  args: { onSelect: fn() },
  render: (args) => tabs(args),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'Income' }))
    await expect(canvas.getByRole('tab', { name: 'Income' })).toHaveAttribute('aria-selected', 'true')
    await expect(canvas.getByRole('tab', { name: 'All 24' })).toHaveAttribute('aria-selected', 'false')
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Every income')
    await expect(args.onSelect).toHaveBeenCalledTimes(1)
    await expect(args.onSelect).toHaveBeenCalledWith(1)
  },
}

export const ArrowsMoveAndOpen: Story = {
  render: () => tabs({}),
  play: async ({ canvas, userEvent, step }) => {
    const isOpen = async (name: string) => {
      await expect(canvas.getByRole('tab', { name })).toHaveFocus()
      await expect(canvas.getByRole('tab', { name })).toHaveAttribute('aria-selected', 'true')
    }
    await userEvent.click(canvas.getByRole('tab', { name: 'All 24' }))
    await step('Arrows go around', async () => {
      await userEvent.keyboard('{ArrowRight}')
      await isOpen('Income')
      await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
      await isOpen('Expenses')
      await userEvent.keyboard('{ArrowRight}')
      await isOpen('All 24')
    })
    await step('End and Home', async () => {
      await userEvent.keyboard('{End}')
      await isOpen('Expenses')
      await userEvent.keyboard('{Home}')
      await isOpen('All 24')
    })
  },
}

/** The tabs are a single stop: Tab goes from the open one straight to its panel. */
export const TabGoesToThePanel: Story = {
  render: () => tabs({ defaultSelectedIndex: 1 }),
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('tab', { name: 'Income' })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('tabpanel')).toHaveFocus()
    await userEvent.tab({ shift: true })
    await expect(canvas.getByRole('tab', { name: 'Income' })).toHaveFocus()
  },
}

export const KeepsWhatWasTyped: Story = {
  render: () => tabs({}),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Search' }), 'rent')
    await userEvent.click(canvas.getByRole('tab', { name: 'Income' }))
    await expect(canvas.queryByRole('textbox')).not.toBeInTheDocument()
    await userEvent.click(canvas.getByRole('tab', { name: 'All 24' }))
    await expect(canvas.getByRole('textbox', { name: 'Search' })).toHaveValue('rent')
  },
}

/** With `selectedIndex`, the page decides: a click only asks for the change. */
export const ControlledFromOutside: Story = {
  args: { onSelect: fn() },
  render: (args) => tabs({ ...args, selectedIndex: 0 }),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'Expenses' }))
    await expect(args.onSelect).toHaveBeenCalledWith(2)
    await expect(canvas.getByRole('tab', { name: 'All 24' })).toHaveAttribute('aria-selected', 'true')
  },
}
