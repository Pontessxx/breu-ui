import { Car, Heart, House, Music, ShoppingCart } from 'lucide-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from './Select.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Atoms/Select',
  component: Select,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children', 'placeholder'),
    noControl('children'),
    inCategory('Appearance', 'controlSize', 'block'),
    inCategory('Behavior', 'id', 'name', 'onChange'),
    inCategory('Accessibility', 'aria-label', 'aria-describedby', 'aria-invalid'),
    inCategory('State', 'value', 'defaultValue', 'validationStatus', 'disabled', 'required'),
  ),
  args: { 'aria-label': 'Option', children: null },
  decorators: [(Story) => <div style={{ minHeight: '16rem' }}><Story /></div>],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

const choices = [1, 2, 3, 4, 5, 6].map((n) => (
  <Select.Option key={n} value={String(n)}>{`Choice ${n}`}</Select.Option>
))

export const Default: Story = { args: { defaultValue: '1', children: choices } }

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <Select key={size} aria-label={size} controlSize={size} defaultValue="1">
          {choices}
        </Select>
      ))}
    </div>
  ),
}

export const Block: Story = { args: { block: true, defaultValue: '1', children: choices } }

export const Placeholder: Story = { args: { placeholder: 'No choice selected', children: choices } }

export const WithOptionGroups: Story = {
  args: {
    defaultValue: '1',
    children: (
      <>
        <Select.OptGroup label="Group one">{choices.slice(0, 4)}</Select.OptGroup>
        <Select.OptGroup label="Group two" disabled>{choices.slice(4)}</Select.OptGroup>
      </>
    ),
  },
}

export const WithDisabledOption: Story = {
  args: {
    defaultValue: '1',
    children: (
      <>
        <Select.Option value="1">Choice 1</Select.Option>
        <Select.Option value="2" disabled>Choice 2</Select.Option>
        <Select.Option value="3">Choice 3</Select.Option>
      </>
    ),
  },
}

/** With a title in the list, icons and colors: like the category picker of the example app. */
export const WithIcons: Story = {
  args: {
    'aria-label': 'Category',
    defaultValue: 'food',
    children: (
      <Select.OptGroup label="Expenses">
        <Select.Option value="food" leadingVisual={ShoppingCart} color="var(--color-chart-2)">Food</Select.Option>
        <Select.Option value="housing" leadingVisual={House} color="var(--color-chart-1)">Housing</Select.Option>
        <Select.Option value="health" leadingVisual={Heart} color="var(--color-chart-3)">Health</Select.Option>
        <Select.Option value="leisure" leadingVisual={Music} color="var(--color-chart-4)">Leisure</Select.Option>
        <Select.Option value="transport" leadingVisual={Car} color="var(--color-chart-6)">Transportation</Select.Option>
      </Select.OptGroup>
    ),
  },
}

export const Disabled: Story = { args: { disabled: true, defaultValue: '1', children: choices } }
