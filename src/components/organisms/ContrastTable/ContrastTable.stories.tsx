import type { Meta, StoryObj } from '@storybook/react-vite'
import { ContrastTable } from './ContrastTable.tsx'

const meta = {
  title: 'Organisms/ContrastTable',
  component: ContrastTable,
} satisfies Meta<typeof ContrastTable>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { tokens: ['--color-chart-1', '--color-chart-4'], against: '--color-bg-raised', required: 3 },
}
