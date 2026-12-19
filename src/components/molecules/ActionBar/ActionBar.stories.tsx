import type { Meta, StoryObj } from '@storybook/react-vite'
import { Archive, Bold, Code, Heart, Italic, Link, Paperclip, Pencil, Search } from 'lucide-react'
import { ActionBar } from './ActionBar.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/ActionBar',
  component: ActionBar,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('Appearance', 'size'),
    inCategory('Accessibility', 'aria-label'),
    noControl('children'),
  ),
  args: {
    'aria-label': 'Text formatting',
    children: (
      <>
        <ActionBar.IconButton icon={Bold} aria-label="Bold" />
        <ActionBar.IconButton icon={Italic} aria-label="Italic" />
        <ActionBar.IconButton icon={Code} aria-label="Code" />
        <ActionBar.IconButton icon={Link} aria-label="Link" />
      </>
    ),
  },
} satisfies Meta<typeof ActionBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Small: Story = { args: { size: 'sm' } }

export const Large: Story = { args: { size: 'lg' } }

export const WithDividers: Story = {
  args: {
    'aria-label': 'Message actions',
    children: (
      <>
        <ActionBar.IconButton icon={Search} aria-label="Search" />
        <ActionBar.IconButton icon={Pencil} aria-label="Edit" />
        <ActionBar.IconButton icon={Archive} aria-label="Archive" />
        <ActionBar.Divider />
        <ActionBar.IconButton icon={Heart} aria-label="Favorite" />
        <ActionBar.IconButton icon={Paperclip} aria-label="Attach file" />
      </>
    ),
  },
}

export const TextButtons: Story = {
  args: {
    'aria-label': 'Job actions',
    children: (
      <>
        <ActionBar.Button>Edit</ActionBar.Button>
        <ActionBar.Button>Duplicate</ActionBar.Button>
        <ActionBar.Button>Export to CSV</ActionBar.Button>
      </>
    ),
  },
}

export const WithDisabled: Story = {
  args: {
    children: (
      <>
        <ActionBar.IconButton icon={Bold} aria-label="Bold" />
        <ActionBar.IconButton icon={Italic} aria-label="Italic" />
        <ActionBar.IconButton icon={Link} aria-label="Link" disabled />
      </>
    ),
  },
}

/** In a narrow column, what does not fit moves to the "…" menu. */
export const Overflow: Story = {
  args: {
    children: (
      <>
        <ActionBar.IconButton icon={Bold} aria-label="Bold" />
        <ActionBar.IconButton icon={Italic} aria-label="Italic" />
        <ActionBar.IconButton icon={Code} aria-label="Code" />
        <ActionBar.IconButton icon={Link} aria-label="Link" />
        <ActionBar.Divider />
        <ActionBar.IconButton icon={Heart} aria-label="Favorite" />
        <ActionBar.IconButton icon={Paperclip} aria-label="Attach file" />
        <ActionBar.IconButton icon={Search} aria-label="Search" />
      </>
    ),
  },
  decorators: [(Story) => <div style={{ width: '12rem', padding: '0.5rem', border: 'var(--line-width) solid var(--color-border)' }}><Story /></div>],
}
