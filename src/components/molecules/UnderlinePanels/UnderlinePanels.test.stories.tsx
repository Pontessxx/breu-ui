import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { TextInput } from '../../atoms/TextInput/TextInput.tsx'
import { UnderlinePanels } from './UnderlinePanels.tsx'

const meta = {
  title: 'Tests/UnderlinePanels',
  component: UnderlinePanels,
  args: { 'aria-label': 'Transactions', onSelect: fn(), children: null },
  render: (args) => (
    <UnderlinePanels {...args}>
      <UnderlinePanels.Tab counter={24}>All</UnderlinePanels.Tab>
      <UnderlinePanels.Tab>Income</UnderlinePanels.Tab>
      <UnderlinePanels.Tab>Expenses</UnderlinePanels.Tab>
      <UnderlinePanels.Panel>
        <TextInput aria-label="Search" />
      </UnderlinePanels.Panel>
      <UnderlinePanels.Panel>Every income</UnderlinePanels.Panel>
      <UnderlinePanels.Panel>Every expense</UnderlinePanels.Panel>
    </UnderlinePanels>
  ),
} satisfies Meta<typeof UnderlinePanels>

export default meta
type Story = StoryObj<typeof meta>

export const StartsOnTheFirstTab: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('tablist', { name: 'Transactions' })).toBeVisible()
    const all = canvas.getByRole('tab', { name: 'All 24' })
    await expect(all).toHaveAttribute('aria-selected', 'true')
    // Só o painel aberto existe para quem usa leitor de tela, e ele leva o nome da aba.
    const panel = canvas.getByRole('tabpanel')
    await expect(panel).toHaveAccessibleName('All 24')
    await expect(all).toHaveAttribute('aria-controls', panel.id)
  },
}

export const CanStartOnAnotherTab: Story = {
  args: { defaultSelectedIndex: 2 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('tab', { name: 'Expenses' })).toHaveAttribute('aria-selected', 'true')
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Every expense')
  },
}

export const ClickOpensThePanel: Story = {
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
  args: { defaultSelectedIndex: 1 },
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
  args: { selectedIndex: 0 },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'Expenses' }))
    await expect(args.onSelect).toHaveBeenCalledWith(2)
    await expect(canvas.getByRole('tab', { name: 'All 24' })).toHaveAttribute('aria-selected', 'true')
  },
}
