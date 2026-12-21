import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { Radio } from '../../atoms/Radio/Radio.tsx'
import { RadioGroup } from './RadioGroup.tsx'

const meta = {
  title: 'Tests/RadioGroup',
  component: RadioGroup,
  args: {
    name: 'period',
    onChange: fn(),
    children: (
      <>
        <RadioGroup.Label>Period</RadioGroup.Label>
        <Radio value="month" defaultChecked>Month</Radio>
        <Radio value="year">Year</Radio>
      </>
    ),
  },
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

export const SaysWhichOneWasChosen: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: 'Year' }))
    await expect(args.onChange).toHaveBeenCalledTimes(1)
    await expect(args.onChange).toHaveBeenCalledWith('year', expect.anything())
    // O grupo dá o mesmo nome aos dois: escolher um desmarca o outro.
    await expect(canvas.getByRole('radio', { name: 'Month' })).not.toBeChecked()
    await userEvent.keyboard('{ArrowUp}')
    await expect(canvas.getByRole('radio', { name: 'Month' })).toBeChecked()
    await expect(args.onChange).toHaveBeenLastCalledWith('month', expect.anything())
  },
}

export const DisabledCannotBeChosen: Story = {
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    canvas.getByRole('radio', { name: 'Year' }).click()
    await expect(canvas.getByRole('radio', { name: 'Year' })).not.toBeChecked()
    await expect(args.onChange).not.toHaveBeenCalled()
  },
}

export const RequiredGoesToEveryOption: Story = {
  args: { required: true },
  play: async ({ canvas }) => {
    for (const radio of canvas.getAllByRole('radio')) await expect(radio).toBeRequired()
  },
}
