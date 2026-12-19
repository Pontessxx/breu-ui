import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { SearchField } from './SearchField.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/SearchField',
  component: SearchField,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'placeholder', 'label'),
    inCategory('Appearance', 'showLabel'),
    inCategory('State', 'value'),
    inCategory('Behavior', 'onChange'),
    noControl('onChange'),
  ),
  args: { label: 'Search Breu', placeholder: 'Search Breu', value: '', onChange: () => {} },
  decorators: [(Story) => <div style={{ width: '13rem' }}><Story /></div>],
} satisfies Meta<typeof SearchField>

export default meta
type Story = StoryObj<typeof meta>

function Controlled(args: React.ComponentProps<typeof SearchField>) {
  const [value, setValue] = useState('')
  return <SearchField {...args} value={value} onChange={setValue} />
}

export const Default: Story = { render: (args) => <Controlled {...args} /> }

export const Filled: Story = { args: { value: 'color' } }
