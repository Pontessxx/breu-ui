import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs } from './Tabs.tsx'

const meta = { title: 'Molecules/Tabs', component: Tabs } satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { label: 'Applications', items: [{ label: 'Applied', count: 12 }, { label: 'Interview', count: 4 }, { label: 'Offer' }] },
}
