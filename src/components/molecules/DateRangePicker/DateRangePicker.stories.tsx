import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { DateRangePicker, type DateRange } from './DateRangePicker.tsx'

const meta = { title: 'Molecules/DateRangePicker', component: DateRangePicker, tags: ['autodocs'] } satisfies Meta<typeof DateRangePicker>

export default meta
type Story = StoryObj<typeof meta>

function Demo({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [value, setValue] = useState<DateRange>(() => {
    const today = new Date()
    return { start: new Date(today.getFullYear(), today.getMonth(), 1), end: new Date(today.getFullYear(), today.getMonth() + 1, 0) }
  })
  return (
    <DateRangePicker aria-label="Period" value={value} onChange={setValue} defaultOpen={defaultOpen}>
      <DateRangePicker.Preset range="today">Today</DateRangePicker.Preset>
      <DateRangePicker.Preset range="last7">Last 7 days</DateRangePicker.Preset>
      <DateRangePicker.Preset range="last30">Last 30 days</DateRangePicker.Preset>
      <DateRangePicker.Preset range="thisMonth">This month</DateRangePicker.Preset>
      <DateRangePicker.Preset range="lastMonth">Last month</DateRangePicker.Preset>
      <DateRangePicker.Preset range="thisYear">This year</DateRangePicker.Preset>
    </DateRangePicker>
  )
}

export const Default: Story = { args: { value: { start: null, end: null }, onChange: () => {}, 'aria-label': 'Period' }, render: () => <Demo /> }
export const Open: Story = { args: { value: { start: null, end: null }, onChange: () => {}, 'aria-label': 'Period' }, render: () => <Demo defaultOpen /> }
