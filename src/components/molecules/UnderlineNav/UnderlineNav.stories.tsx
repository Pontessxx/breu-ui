import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowLeftRight, LayoutDashboard, PiggyBank } from 'lucide-react'
import { UnderlineNav } from './UnderlineNav.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/UnderlineNav',
  component: UnderlineNav,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('Accessibility', 'aria-label'),
    noControl('children'),
  ),
  // A rota da story decide qual item é o atual.
  parameters: { route: '/account' },
  args: { 'aria-label': 'Account', children: null },
} satisfies Meta<typeof UnderlineNav>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <UnderlineNav {...args}>
      <UnderlineNav.Item to="/account">Overview</UnderlineNav.Item>
      <UnderlineNav.Item to="/account/transactions">Transactions</UnderlineNav.Item>
      <UnderlineNav.Item to="/account/goals">Goals</UnderlineNav.Item>
      <UnderlineNav.Item to="/account/budgets">Budgets</UnderlineNav.Item>
      <UnderlineNav.Item to="/account/reports">Reports</UnderlineNav.Item>
    </UnderlineNav>
  ),
}

export const WithCounters: Story = {
  render: (args) => (
    <UnderlineNav {...args}>
      <UnderlineNav.Item href="#overview" aria-current="page">Overview</UnderlineNav.Item>
      <UnderlineNav.Item href="#bills" counter={12}>Bills</UnderlineNav.Item>
      <UnderlineNav.Item href="#transactions" counter={4}>Transactions</UnderlineNav.Item>
    </UnderlineNav>
  ),
}

export const WithLeadingVisuals: Story = {
  render: (args) => (
    <UnderlineNav {...args}>
      <UnderlineNav.Item to="/account" leadingVisual={LayoutDashboard}>Overview</UnderlineNav.Item>
      <UnderlineNav.Item to="/account/transactions" leadingVisual={ArrowLeftRight}>Transactions</UnderlineNav.Item>
      <UnderlineNav.Item to="/account/goals" leadingVisual={PiggyBank}>Goals</UnderlineNav.Item>
    </UnderlineNav>
  ),
}

export const WithLinks: Story = {
  render: (args) => (
    <UnderlineNav {...args}>
      <UnderlineNav.Item href="#overview" aria-current="page">Overview</UnderlineNav.Item>
      <UnderlineNav.Item href="#transactions">Transactions</UnderlineNav.Item>
      <UnderlineNav.Item href="#goals">Goals</UnderlineNav.Item>
    </UnderlineNav>
  ),
}

/** In a narrow box, the items that do not fit move to the "…" menu. */
export const Overflow: Story = {
  render: (args) => (
    <div style={{ width: '20rem' }}>
      <UnderlineNav {...args}>
        <UnderlineNav.Item to="/account">Overview</UnderlineNav.Item>
        <UnderlineNav.Item to="/account/transactions">Transactions</UnderlineNav.Item>
        <UnderlineNav.Item to="/account/goals" counter={4}>Goals</UnderlineNav.Item>
        <UnderlineNav.Item to="/account/budgets">Budgets</UnderlineNav.Item>
        <UnderlineNav.Item to="/account/reports">Reports</UnderlineNav.Item>
        <UnderlineNav.Item to="/account/settings">Settings</UnderlineNav.Item>
      </UnderlineNav>
    </div>
  ),
}
