import type { Meta, StoryObj } from '@storybook/react-vite'
import { Breadcrumbs } from './Breadcrumbs.tsx'

const meta = {
  title: 'Molecules/Breadcrumbs',
  component: Breadcrumbs,
  tags: ['autodocs'],
  args: {
    items: [{ label: 'Home', to: '/' }, { label: 'Transactions', to: '/transactions' }, { label: 'Detail' }],
  },
} satisfies Meta<typeof Breadcrumbs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const SingleLevel: Story = { args: { items: [{ label: 'Home' }] } }

/** Itens do meio sem `to` viram texto simples (ex.: o nome de uma seção). */
export const WithSection: Story = {
  args: { items: [{ label: 'Home', to: '/' }, { label: 'Foundations' }, { label: 'Colors' }] },
}
