import { Car, Heart, House, Music, ShoppingCart } from 'lucide-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from './Select.tsx'

const meta = {
  title: 'Atoms/Select',
  component: Select,
  decorators: [(Story) => <div style={{ minHeight: '16rem' }}><Story /></div>],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    'aria-label': 'Option',
    defaultValue: 'one',
    options: [
      { value: 'one', label: 'Option 1' },
      { value: 'two', label: 'Option 2' },
      { value: 'three', label: 'Option 3' },
    ],
  },
}

/** Com título na lista, ícones e cores: como o seletor de categoria do app de exemplo. */
export const WithIcons: Story = {
  args: {
    'aria-label': 'Category',
    groupLabel: 'Expenses',
    defaultValue: 'food',
    options: [
      { value: 'food', label: 'Food', icon: ShoppingCart, color: 'var(--color-chart-2)' },
      { value: 'housing', label: 'Housing', icon: House, color: 'var(--color-chart-1)' },
      { value: 'health', label: 'Health', icon: Heart, color: 'var(--color-chart-3)' },
      { value: 'leisure', label: 'Leisure', icon: Music, color: 'var(--color-chart-4)' },
      { value: 'transport', label: 'Transportation', icon: Car, color: 'var(--color-chart-6)' },
    ],
  },
}

export const Placeholder: Story = { args: { 'aria-label': 'Option', options: [{ value: 'one', label: 'Option 1' }] } }
export const Disabled: Story = { args: { 'aria-label': 'Option', disabled: true, defaultValue: 'one', options: [{ value: 'one', label: 'Option 1' }] } }
