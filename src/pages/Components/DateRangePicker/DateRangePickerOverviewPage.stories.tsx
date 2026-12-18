import type { Meta, StoryObj } from '@storybook/react-vite'
import { DateRangePickerOverviewPage } from './DateRangePickerOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/DateRangePicker/Overview',
  component: DateRangePickerOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/daterangepicker' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof DateRangePickerOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
