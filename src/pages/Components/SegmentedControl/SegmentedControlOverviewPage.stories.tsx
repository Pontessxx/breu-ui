import type { Meta, StoryObj } from '@storybook/react-vite'
import { SegmentedControlOverviewPage } from './SegmentedControlOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/SegmentedControl/Overview',
  component: SegmentedControlOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/segmentedcontrol' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SegmentedControlOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
