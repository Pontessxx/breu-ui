import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { Checkbox } from '../../atoms/Checkbox/Checkbox.tsx'
import { CheckboxGroup } from './CheckboxGroup.tsx'

const meta = {
  title: 'Tests/CheckboxGroup',
  component: CheckboxGroup,
  args: { onChange: fn(), children: null },
  render: (args) => (
    <CheckboxGroup {...args}>
      <CheckboxGroup.Label>Categories</CheckboxGroup.Label>
      <CheckboxGroup.Caption>Pick the ones to include.</CheckboxGroup.Caption>
      <Checkbox value="housing">Housing</Checkbox>
      <Checkbox value="food" defaultChecked>
        Food
      </Checkbox>
      <Checkbox value="transport">Transport</Checkbox>
    </CheckboxGroup>
  ),
} satisfies Meta<typeof CheckboxGroup>

export default meta
type Story = StoryObj<typeof meta>

export const IsNamedByTheLabelAndDescribedByTheCaption: Story = {
  play: async ({ canvas }) => {
    const group = canvas.getByRole('group', { name: 'Categories' })
    await expect(group).toHaveAccessibleDescription('Pick the ones to include.')
    await expect(canvas.getAllByRole('checkbox')).toHaveLength(3)
  },
}

export const ReportsEveryCheckedValue: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Transport' }))
    await expect(args.onChange).toHaveBeenCalledTimes(1)
    // Na ordem em que aparecem na tela, não na ordem dos cliques.
    await expect((args.onChange as ReturnType<typeof fn>).mock.calls[0][0]).toEqual(['food', 'transport'])
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Housing' }))
    await expect((args.onChange as ReturnType<typeof fn>).mock.calls[1][0]).toEqual(['housing', 'food', 'transport'])
  },
}

export const UncheckingRemovesTheValue: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Food' }))
    await expect((args.onChange as ReturnType<typeof fn>).mock.calls[0][0]).toEqual([])
  },
}

export const WorksWithoutAnOnChange: Story = {
  args: { onChange: undefined },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Housing' }))
    await expect(canvas.getByRole('checkbox', { name: 'Housing' })).toBeChecked()
  },
}

export const RequiredIsAnnouncedInTheLabel: Story = {
  args: { required: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('group', { name: /^Categories.*required$/ })).toBeVisible()
  },
}

export const DisabledTurnsOffEveryOption: Story = {
  args: { disabled: true },
  play: async ({ args, canvas, userEvent }) => {
    for (const box of canvas.getAllByRole('checkbox')) await expect(box).toBeDisabled()
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Housing' }))
    await expect(args.onChange).not.toHaveBeenCalled()
  },
}

export const ValidationDescribesTheGroup: Story = {
  render: (args) => (
    <CheckboxGroup {...args}>
      <CheckboxGroup.Label>Categories</CheckboxGroup.Label>
      <Checkbox value="housing">Housing</Checkbox>
      <CheckboxGroup.Validation variant="danger">Pick at least one</CheckboxGroup.Validation>
    </CheckboxGroup>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('group', { name: 'Categories' })).toHaveAccessibleDescription('Pick at least one')
  },
}

export const CanBeNamedByAnotherElement: Story = {
  render: (args) => (
    <>
      <h2 id="title">Include in the report</h2>
      <CheckboxGroup {...args} aria-labelledby="title">
        <Checkbox value="housing">Housing</Checkbox>
        <Checkbox value="food">Food</Checkbox>
      </CheckboxGroup>
    </>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('group', { name: 'Include in the report' })).toBeVisible()
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Food' }))
    await expect((args.onChange as ReturnType<typeof fn>).mock.calls[0][0]).toEqual(['food'])
  },
}

export const DisabledByAnotherElementIsAnnounced: Story = {
  args: { disabled: true },
  render: (args) => (
    <>
      <h2 id="title">Include in the report</h2>
      <CheckboxGroup {...args} aria-labelledby="title">
        <Checkbox value="housing">Housing</Checkbox>
      </CheckboxGroup>
    </>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('group', { name: 'Include in the report' })).toHaveAttribute('aria-disabled', 'true')
  },
}
