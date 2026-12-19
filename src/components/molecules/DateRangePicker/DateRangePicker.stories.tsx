import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState, type ComponentProps } from 'react'
import { DateRangePicker, type DateRange } from './DateRangePicker.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/DateRangePicker',
  component: DateRangePicker,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children', 'placeholder'),
    inCategory('Appearance', 'size'),
    inCategory('State', 'value', 'disabled', 'defaultOpen'),
    inCategory('Behavior', 'onChange', 'locale', 'weekStartsOn', 'minDate', 'maxDate'),
    inCategory('Accessibility', 'aria-label'),
    noControl('children', 'value', 'onChange', 'minDate', 'maxDate'),
  ),
} satisfies Meta<typeof DateRangePicker>

export default meta
type Story = StoryObj<typeof meta>

function Demo(props: Partial<ComponentProps<typeof DateRangePicker>>) {
  const [value, setValue] = useState<DateRange>(() => {
    const today = new Date()
    return { start: new Date(today.getFullYear(), today.getMonth(), 1), end: new Date(today.getFullYear(), today.getMonth() + 1, 0) }
  })
  return (
    <DateRangePicker aria-label="Period" {...props} value={value} onChange={setValue}>
      <DateRangePicker.Preset range="today">Today</DateRangePicker.Preset>
      <DateRangePicker.Preset range="last7">Last 7 days</DateRangePicker.Preset>
      <DateRangePicker.Preset range="last30">Last 30 days</DateRangePicker.Preset>
      <DateRangePicker.Preset range="thisMonth">This month</DateRangePicker.Preset>
      <DateRangePicker.Preset range="lastMonth">Last month</DateRangePicker.Preset>
      <DateRangePicker.Preset range="thisYear">This year</DateRangePicker.Preset>
    </DateRangePicker>
  )
}

export const Default: Story = { args: { value: { start: null, end: null }, onChange: () => {}, 'aria-label': 'Period' }, render: (args) => <Demo {...args} /> }
export const Open: Story = { args: { value: { start: null, end: null }, onChange: () => {}, 'aria-label': 'Period' }, render: () => <Demo defaultOpen /> }
