import type { Meta, StoryObj } from '@storybook/react-vite'
import { Settings } from 'lucide-react'
import { NavItem } from './NavItem.tsx'

const meta = {
  title: 'Molecules/NavItem',
  component: NavItem,
  tags: ['autodocs'],
  args: { label: 'Component status', to: '/component-status' },
  decorators: [(Story) => <div style={{ width: '13rem' }}><Story /></div>],
} satisfies Meta<typeof NavItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** O item fica ativo quando a rota atual é a dele. */
export const Active: Story = { parameters: { route: '/component-status' } }

export const WithIcon: Story = { args: { icon: Settings, label: 'Settings', to: '/settings' } }
