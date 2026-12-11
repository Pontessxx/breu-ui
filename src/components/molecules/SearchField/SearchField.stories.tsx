import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { SearchField } from './SearchField.tsx'

const meta = {
  title: 'Molecules/SearchField',
  component: SearchField,
  tags: ['autodocs'],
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
