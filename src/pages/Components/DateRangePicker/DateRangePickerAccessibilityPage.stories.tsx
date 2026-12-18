import type { Meta, StoryObj } from '@storybook/react-vite'
import { DateRangePickerAccessibilityPage } from './DateRangePickerAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/DateRangePicker/Accessibility',
  component: DateRangePickerAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/daterangepicker/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof DateRangePickerAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
