import { Pencil, Trash2 } from 'lucide-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { MenuList } from './MenuList.tsx'

const meta = { title: 'Molecules/MenuList', component: MenuList } satisfies Meta<typeof MenuList>

export default meta
type Story = StoryObj<typeof meta>

export const Actions: Story = { args: { items: [{ label: 'Edit', icon: Pencil }, { label: 'Delete', icon: Trash2, danger: true }] } }
export const Filters: Story = { args: { title: 'Filter', selectable: true, items: [{ label: 'All' }, { label: 'Open' }, { label: 'Closed' }] } }
