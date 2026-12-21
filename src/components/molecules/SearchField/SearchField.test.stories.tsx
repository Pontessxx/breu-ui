import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect } from 'storybook/test'
import { SearchField } from './SearchField.tsx'

function Example({ showLabel }: { showLabel?: boolean }) {
  const [value, setValue] = useState('')
  return <SearchField label="Search entries" showLabel={showLabel} value={value} onChange={setValue} />
}

const meta = { title: 'Tests/SearchField', component: Example } satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const TypesAndClears: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('searchbox', { name: 'Search entries' })
    await expect(canvas.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument()
    await userEvent.type(field, 'rent')
    await expect(field).toHaveValue('rent')
    await userEvent.click(canvas.getByRole('button', { name: 'Clear search' }))
    await expect(field).toHaveValue('')
    await expect(field).toHaveFocus()
    await expect(canvas.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument()
  },
}

export const TheVisibleLabelNamesTheField: Story = {
  args: { showLabel: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Search entries'))
    await expect(canvas.getByRole('searchbox', { name: 'Search entries' })).toHaveFocus()
  },
}
