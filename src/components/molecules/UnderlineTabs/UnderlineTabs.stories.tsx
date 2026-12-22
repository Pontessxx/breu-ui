import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowLeftRight, Layers, LayoutDashboard, PiggyBank, Receipt, Wallet } from 'lucide-react'
import { UnderlineTabs } from './UnderlineTabs.tsx'
import { ControlledTabs } from '../../../pages/Components/UnderlineTabs/ControlledTabs.tsx'
import controlledSource from '../../../pages/Components/UnderlineTabs/ControlledTabs.tsx?raw'
import { TransactionTabs } from '../../../pages/Components/UnderlineTabs/TransactionTabs.tsx'
import transactionSource from '../../../pages/Components/UnderlineTabs/TransactionTabs.tsx?raw'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'
import { showFile } from '../../../stories/showFile.ts'

const description = `
Titles in a row, with a line under the current one. The items decide which of the two forms it takes.

**Links:** items with \`to\` or \`href\`. Each one leads to a page with its own address, and the set is a navigation. The
current page comes from the route, or from \`aria-current\`. Items that do not fit move to a "…" menu.

**Tabs:** items with no address, followed by one \`Panel\` for each, in the same order. They swap the content of the same
page. A tab opens by click, or when the arrow keys give it focus, and the set scrolls sideways when it does not fit.
From data, use one \`map\` for the items and another for the panels.

**When to use another one**

- \`SegmentedControl\`: the same data, shown in another way, like a list or a board.

**What you have to do**

- Name the set with \`aria-label\`.
- Keep the titles short, one or two words.
- Use a counter only for what really is a count of items.
`

const meta = {
  title: 'Molecules/UnderlineTabs',
  component: UnderlineTabs,
  subcomponents: {
    'UnderlineTabs.Item': UnderlineTabs.Item,
    'UnderlineTabs.Panel': UnderlineTabs.Panel,
  },
  tags: ['autodocs'],
  parameters: { docs: { description: { component: description } }, route: '/account' },
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('State', 'selectedIndex', 'defaultSelectedIndex'),
    inCategory('Behavior', 'onSelect'),
    inCategory('Accessibility', 'aria-label'),
    noControl('children', 'onSelect'),
  ),
  args: { 'aria-label': 'Account', children: null },
} satisfies Meta<typeof UnderlineTabs>

export default meta
type Story = StoryObj<typeof meta>

const box = (Story: () => React.ReactElement) => <div style={{ width: 'min(28rem, 100%)' }}><Story /></div>

/** Items with `to` follow the route of the app. The story is on `/account`, so Overview is the current one. */
export const Default: Story = {
  render: (args) => (
    <UnderlineTabs {...args}>
      <UnderlineTabs.Item to="/account">Overview</UnderlineTabs.Item>
      <UnderlineTabs.Item to="/account/transactions">Transactions</UnderlineTabs.Item>
      <UnderlineTabs.Item to="/account/goals">Goals</UnderlineTabs.Item>
      <UnderlineTabs.Item to="/account/budgets">Budgets</UnderlineTabs.Item>
      <UnderlineTabs.Item to="/account/reports">Reports</UnderlineTabs.Item>
    </UnderlineTabs>
  ),
}

/** `href` makes a regular link. Mark the current one with `aria-current`. */
export const WithLinks: Story = {
  render: (args) => (
    <UnderlineTabs {...args}>
      <UnderlineTabs.Item href="#overview" aria-current="page">Overview</UnderlineTabs.Item>
      <UnderlineTabs.Item href="#transactions">Transactions</UnderlineTabs.Item>
      <UnderlineTabs.Item href="#goals">Goals</UnderlineTabs.Item>
    </UnderlineTabs>
  ),
}

export const WithCounters: Story = {
  render: (args) => (
    <UnderlineTabs {...args}>
      <UnderlineTabs.Item href="#overview" aria-current="page">Overview</UnderlineTabs.Item>
      <UnderlineTabs.Item href="#bills" counter={12}>Bills</UnderlineTabs.Item>
      <UnderlineTabs.Item href="#transactions" counter={4}>Transactions</UnderlineTabs.Item>
    </UnderlineTabs>
  ),
}

export const WithLeadingVisuals: Story = {
  render: (args) => (
    <UnderlineTabs {...args}>
      <UnderlineTabs.Item to="/account" leadingVisual={LayoutDashboard}>Overview</UnderlineTabs.Item>
      <UnderlineTabs.Item to="/account/transactions" leadingVisual={ArrowLeftRight}>Transactions</UnderlineTabs.Item>
      <UnderlineTabs.Item to="/account/goals" leadingVisual={PiggyBank}>Goals</UnderlineTabs.Item>
    </UnderlineTabs>
  ),
}

/** In a narrow box, the links that do not fit move to the "…" menu. */
export const Overflow: Story = {
  render: (args) => (
    <div style={{ width: '20rem' }}>
      <UnderlineTabs {...args}>
        <UnderlineTabs.Item to="/account">Overview</UnderlineTabs.Item>
        <UnderlineTabs.Item to="/account/transactions">Transactions</UnderlineTabs.Item>
        <UnderlineTabs.Item to="/account/goals" counter={4}>Goals</UnderlineTabs.Item>
        <UnderlineTabs.Item to="/account/budgets">Budgets</UnderlineTabs.Item>
        <UnderlineTabs.Item to="/account/reports">Reports</UnderlineTabs.Item>
        <UnderlineTabs.Item to="/account/settings">Settings</UnderlineTabs.Item>
      </UnderlineTabs>
    </div>
  ),
}

/** Items with no address are tabs. The first item opens the first panel, and so on. */
export const Tabs: Story = {
  args: { 'aria-label': 'Transactions' },
  decorators: [box],
  render: (args) => (
    <UnderlineTabs {...args}>
      <UnderlineTabs.Item>All</UnderlineTabs.Item>
      <UnderlineTabs.Item>Income</UnderlineTabs.Item>
      <UnderlineTabs.Item>Expenses</UnderlineTabs.Item>
      <UnderlineTabs.Panel>24 transactions in total.</UnderlineTabs.Panel>
      <UnderlineTabs.Panel>9 transactions that brought money in.</UnderlineTabs.Panel>
      <UnderlineTabs.Panel>15 transactions that took money out.</UnderlineTabs.Panel>
    </UnderlineTabs>
  ),
}

/**
 * Keep a list of views, each with its items. One `map` makes the tabs and another makes the panels, so both follow the
 * same order. The counter is the size of each list.
 */
export const TabsFilledFromData: Story = {
  parameters: showFile(transactionSource, true),
  decorators: [box],
  render: () => <TransactionTabs />,
}

/** `leadingVisual` and `counter` go on each tab. The counter of the open tab is filled. */
export const TabsWithIconsAndCounters: Story = {
  args: { 'aria-label': 'Transactions by state' },
  decorators: [box],
  render: (args) => (
    <UnderlineTabs {...args}>
      <UnderlineTabs.Item leadingVisual={Layers} counter={24}>All</UnderlineTabs.Item>
      <UnderlineTabs.Item leadingVisual={Receipt} counter={12}>Pending</UnderlineTabs.Item>
      <UnderlineTabs.Item leadingVisual={Wallet} counter={5}>Paid</UnderlineTabs.Item>
      <UnderlineTabs.Panel>24 transactions in total.</UnderlineTabs.Panel>
      <UnderlineTabs.Panel>12 transactions waiting for payment.</UnderlineTabs.Panel>
      <UnderlineTabs.Panel>5 transactions already paid.</UnderlineTabs.Panel>
    </UnderlineTabs>
  ),
}

/** `defaultSelectedIndex` picks the tab that opens first. It counts from 0, and the component keeps the state. */
export const StartOnAnotherTab: Story = {
  args: { 'aria-label': 'Period', defaultSelectedIndex: 1 },
  decorators: [box],
  render: (args) => (
    <UnderlineTabs {...args}>
      <UnderlineTabs.Item>Week</UnderlineTabs.Item>
      <UnderlineTabs.Item>Month</UnderlineTabs.Item>
      <UnderlineTabs.Panel>What you spent this week.</UnderlineTabs.Panel>
      <UnderlineTabs.Panel>What you spent this month.</UnderlineTabs.Panel>
    </UnderlineTabs>
  ),
}

/** Pass `selectedIndex` and `onSelect` to know which tab is open, or to open one from outside. */
export const YouKeepTheState: Story = {
  parameters: showFile(controlledSource),
  decorators: [box],
  render: () => <ControlledTabs />,
}

/** When they do not fit, the tabs scroll sideways, with no visible bar. The open tab is brought into view. */
export const ManyTabs: Story = {
  args: { 'aria-label': 'Months' },
  decorators: [box],
  render: (args) => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August']
    return (
      <UnderlineTabs {...args}>
        {months.map((month) => (
          <UnderlineTabs.Item key={month}>{month}</UnderlineTabs.Item>
        ))}
        {months.map((month) => (
          <UnderlineTabs.Panel key={month}>What you spent in {month}.</UnderlineTabs.Panel>
        ))}
      </UnderlineTabs>
    )
  },
}
