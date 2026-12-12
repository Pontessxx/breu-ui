import type { Meta, StoryObj } from '@storybook/react-vite'
import { SegmentedControlGuidelinesPage } from './SegmentedControlGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/SegmentedControl/Guidelines',
  component: SegmentedControlGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/segmentedcontrol/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SegmentedControlGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
