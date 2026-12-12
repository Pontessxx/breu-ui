import type { Meta, StoryObj } from '@storybook/react-vite'
import { Archive, Bold, Code, Heart, Italic, Link, Paperclip, Pencil, Search } from 'lucide-react'
import { ActionBar } from './ActionBar.tsx'

const formatting = [
  { label: 'Bold', icon: Bold },
  { label: 'Italic', icon: Italic },
  { label: 'Code', icon: Code },
  { label: 'Link', icon: Link },
]

const meta = {
  title: 'Molecules/ActionBar',
  component: ActionBar,
  args: { 'aria-label': 'Text formatting', items: formatting },
} satisfies Meta<typeof ActionBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Small: Story = { args: { size: 'sm' } }

export const Large: Story = { args: { size: 'lg' } }

export const WithDividers: Story = {
  args: {
    items: [
      { label: 'Search', icon: Search },
      { label: 'Edit', icon: Pencil },
      { label: 'Archive', icon: Archive },
      { divider: true },
      { label: 'Favorite', icon: Heart },
      { label: 'Attach file', icon: Paperclip },
    ],
  },
}

export const TextButtons: Story = {
  args: { display: 'text', items: [{ label: 'Edit' }, { label: 'Duplicate' }, { label: 'Export to CSV' }] },
}

export const WithDisabled: Story = {
  args: { items: [...formatting.slice(0, 3), { label: 'Link', icon: Link, disabled: true }] },
}

/** Numa coluna estreita, o que não cabe vai para o menu "…". */
export const Overflow: Story = {
  args: {
    items: [...formatting, { divider: true }, { label: 'Favorite', icon: Heart }, { label: 'Attach file', icon: Paperclip }, { label: 'Search', icon: Search }],
  },
  decorators: [(Story) => <div style={{ width: '12rem', padding: '0.5rem', border: 'var(--line-width) solid var(--color-border)' }}><Story /></div>],
}
