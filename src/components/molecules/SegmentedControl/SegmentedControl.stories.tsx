import type { Meta, StoryObj } from '@storybook/react-vite'
import { SegmentedControl } from './SegmentedControl.tsx'

const meta = { title: 'Molecules/SegmentedControl', component: SegmentedControl } satisfies Meta<typeof SegmentedControl>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { label: 'View', options: ['List', 'Board', 'Calendar'] } }
