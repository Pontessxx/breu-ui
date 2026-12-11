import type { Meta, StoryObj } from '@storybook/react-vite'
import { ScaleTable } from './ScaleTable.tsx'

const meta = {
  title: 'Organisms/ScaleTable',
  component: ScaleTable,
  tags: ['autodocs'],
  args: {
    rows: [
      { label: 'control height', prefix: 'control' },
      { label: 'icon', prefix: 'icon' },
      { label: 'spacing', prefix: 'space' },
    ],
  },
} satisfies Meta<typeof ScaleTable>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
