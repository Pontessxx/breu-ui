import type { Meta, StoryObj } from '@storybook/react-vite'
import { DateRangePickerGuidelinesPage } from './DateRangePickerGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/DateRangePicker/Guidelines',
  component: DateRangePickerGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/daterangepicker/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof DateRangePickerGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
