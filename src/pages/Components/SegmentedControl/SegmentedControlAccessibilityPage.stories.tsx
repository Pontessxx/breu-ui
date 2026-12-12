import type { Meta, StoryObj } from '@storybook/react-vite'
import { SegmentedControlAccessibilityPage } from './SegmentedControlAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/SegmentedControl/Accessibility',
  component: SegmentedControlAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/segmentedcontrol/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SegmentedControlAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
