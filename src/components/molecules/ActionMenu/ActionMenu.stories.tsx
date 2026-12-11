import { Copy, Pencil, Trash2 } from 'lucide-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActionMenu } from './ActionMenu.tsx'

const meta = {
  title: 'Molecules/ActionMenu',
  component: ActionMenu,
  decorators: [(Story) => <div style={{ minHeight: '12rem' }}><Story /></div>],
} satisfies Meta<typeof ActionMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { label: 'Dropdown menu', items: [{ label: 'Menu item 1' }, { label: 'Menu item 2' }, { label: 'Menu item 3' }] },
}

export const WithIconsAndDanger: Story = {
  args: {
    label: 'Actions',
    groupLabel: 'Application',
    items: [
      { label: 'Edit', icon: Pencil },
      { label: 'Duplicate', icon: Copy },
      { label: 'Delete', icon: Trash2, danger: true },
    ],
  },
}
