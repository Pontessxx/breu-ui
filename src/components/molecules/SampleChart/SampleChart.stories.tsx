import type { Meta, StoryObj } from '@storybook/react-vite'
import { SampleChart } from './SampleChart.tsx'

const meta = {
  title: 'Molecules/SampleChart',
  component: SampleChart, tags: ['autodocs'],
} satisfies Meta<typeof SampleChart>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
