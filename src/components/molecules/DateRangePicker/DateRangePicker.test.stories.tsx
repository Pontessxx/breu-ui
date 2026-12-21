import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState, type ComponentProps } from 'react'
import { expect, fn, screen, waitFor } from 'storybook/test'
import { DateRangePicker } from './DateRangePicker.tsx'

/** Guarda o período de verdade. O `onChange` do teste recebe o que foi aplicado. */
function Example({ value, onChange, ...props }: ComponentProps<typeof DateRangePicker>) {
  const [range, setRange] = useState(value)
  return (
    <DateRangePicker
      {...props}
      value={range}
      onChange={(next) => {
        onChange(next)
        setRange(next)
      }}
    />
  )
}

const day = (month: number, date: number) => new Date(2026, month - 1, date)

const meta = {
  title: 'Tests/DateRangePicker',
  component: DateRangePicker,
  args: {
    'aria-label': 'Period',
    // 10 de janeiro de 2026 é um sábado.
    value: { start: day(1, 10), end: day(1, 15) },
    onChange: fn(),
    children: <DateRangePicker.Preset range={() => [day(3, 1), day(3, 31)]}>March</DateRangePicker.Preset>,
  },
  render: (args) => <Example {...args} />,
} satisfies Meta<typeof DateRangePicker>

export default meta
type Story = StoryObj<typeof meta>

type User = Parameters<NonNullable<Story['play']>>[0]['userEvent']

const dayButton = (name: string) => screen.getByRole('button', { name: new RegExp(`, ${name}, 20`) })
const open = async (userEvent: User) => {
  await userEvent.click(screen.getByRole('button', { name: /^Period:/ }))
  await waitFor(() => expect(screen.getByRole('dialog', { name: 'Period' })).toBeVisible())
}
const closed = () => waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())

export const PicksTwoDaysInAnyOrderAndApplies: Story = {
  play: async ({ args, userEvent }) => {
    await open(userEvent)
    await userEvent.click(dayButton('January 20'))
    await expect(screen.getByText('Jan 20 2026 · pick an end date')).toBeVisible()
    await userEvent.click(dayButton('January 12'))
    await expect(screen.getByText('Jan 12 — Jan 20 2026 · 9 days')).toBeVisible()
    await expect(args.onChange).not.toHaveBeenCalled()
    await userEvent.click(screen.getByRole('button', { name: 'Apply' }))
    await expect(args.onChange).toHaveBeenCalledTimes(1)
    await expect(args.onChange).toHaveBeenCalledWith({ start: day(1, 12), end: day(1, 20) })
    await closed()
    await waitFor(() => expect(screen.getByRole('button', { name: 'Period: Jan 12 — Jan 20 2026' })).toHaveFocus())
  },
}

export const ASingleDayIsAPeriodToo: Story = {
  play: async ({ args, userEvent }) => {
    await open(userEvent)
    await userEvent.click(dayButton('January 20'))
    await userEvent.click(screen.getByRole('button', { name: 'Apply' }))
    await expect(args.onChange).toHaveBeenCalledWith({ start: day(1, 20), end: day(1, 20) })
  },
}

export const CancelAndEscapeDiscardTheChoice: Story = {
  play: async ({ args, userEvent }) => {
    await open(userEvent)
    await userEvent.click(dayButton('January 20'))
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    await closed()
    await open(userEvent)
    await expect(screen.getByText('Jan 10 — Jan 15 2026 · 6 days')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await closed()
    await expect(args.onChange).not.toHaveBeenCalled()
  },
}

export const AShortcutFillsThePeriod: Story = {
  play: async ({ args, userEvent }) => {
    await open(userEvent)
    await userEvent.click(screen.getByRole('button', { name: 'March' }))
    await expect(screen.getByRole('button', { name: 'March' })).toHaveAttribute('aria-pressed', 'true')
    await expect(screen.getByRole('grid', { name: 'March 2026' })).toBeVisible()
    await userEvent.click(screen.getByRole('button', { name: 'Apply' }))
    await expect(args.onChange).toHaveBeenCalledWith({ start: day(3, 1), end: day(3, 31) })
  },
}

export const WalksWithTheKeyboard: Story = {
  play: async ({ userEvent }) => {
    await open(userEvent)
    dayButton('January 10').focus()
    const steps = [
      ['{ArrowRight}', 'January 11'],
      ['{ArrowDown}', 'January 18'],
      ['{End}', 'January 24'],
      ['{ArrowUp}', 'January 17'],
      ['{ArrowLeft}', 'January 16'],
      ['{Home}', 'January 11'],
      ['{PageDown}', 'February 11'],
      ['{PageUp}', 'January 11'],
    ]
    for (const [key, name] of steps) {
      await userEvent.keyboard(key)
      await waitFor(() => expect(dayButton(name)).toHaveFocus())
    }
    await userEvent.keyboard('{Shift>}{PageDown}{/Shift}')
    await expect(screen.getByRole('grid', { name: 'January 2027' })).toBeVisible()
    await userEvent.keyboard('{Enter}')
    await expect(screen.getByText('Jan 11 2027 · pick an end date')).toBeVisible()
  },
}

export const ChangingTheMonthKeepsTheDaysReachable: Story = {
  play: async ({ userEvent }) => {
    await open(userEvent)
    await userEvent.click(screen.getByRole('button', { name: 'Next month' }))
    await expect(screen.getByRole('grid', { name: 'February 2026' })).toBeVisible()
    await userEvent.tab()
    await expect(dayButton('February 1')).toHaveFocus()
    // As setas partem do dia em foco, não do que tinha foco no outro mês.
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() => expect(dayButton('February 2')).toHaveFocus())
    await userEvent.click(screen.getByRole('button', { name: 'Previous month' }))
    await expect(screen.getByRole('grid', { name: 'January 2026' })).toBeVisible()
  },
}

export const ADayFromTheNextMonthOpensIt: Story = {
  play: async ({ userEvent }) => {
    await open(userEvent)
    await userEvent.click(dayButton('February 3'))
    await expect(screen.getByRole('grid', { name: 'February 2026' })).toBeVisible()
  },
}

export const TheKeyboardStopsAtTheLimits: Story = {
  args: { minDate: day(1, 5), maxDate: day(1, 20) },
  play: async ({ userEvent }) => {
    await open(userEvent)
    await expect(dayButton('January 4')).toBeDisabled()
    await expect(dayButton('January 21')).toBeDisabled()
    dayButton('January 10').focus()
    await userEvent.keyboard('{PageDown}')
    await waitFor(() => expect(dayButton('January 20')).toHaveFocus())
    await userEvent.keyboard('{ArrowRight}')
    await expect(dayButton('January 20')).toHaveFocus()
    await userEvent.keyboard('{PageUp}')
    await waitFor(() => expect(dayButton('January 5')).toHaveFocus())
  },
}

export const OnAPhoneItIsASheet: Story = {
  globals: { viewport: { value: 'sm', isRotated: false } },
  play: async ({ args, userEvent }) => {
    await open(userEvent)
    await userEvent.click(dayButton('January 20'))
    await userEvent.click(screen.getByRole('button', { name: 'Apply' }))
    await expect(args.onChange).toHaveBeenCalledTimes(1)
    await closed()
    await open(userEvent)
    await userEvent.keyboard('{Escape}')
    await closed()
  },
}
