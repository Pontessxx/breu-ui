import type { Meta, StoryObj } from '@storybook/react-vite'
import { Pencil } from 'lucide-react'
import { Button } from '../../atoms/Button/Button.tsx'
import { IconButton } from '../../atoms/IconButton/IconButton.tsx'
import { Tooltip } from './Tooltip.tsx'
import { argTypes, inCategory, noControl, textProps } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'text', 'keybindingHint', 'children'),
    inCategory('Appearance', 'direction'),
    inCategory('Behavior', 'delay'),
    inCategory('Accessibility', 'type'),
    textProps('keybindingHint'),
    noControl('children'),
  ),
  args: { text: 'Saves the job to your list', children: <Button>Save job</Button> },
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const AsLabel: Story = {
  args: { text: 'Edit job', type: 'label', children: <IconButton icon={Pencil} aria-label="Edit job" /> },
}

export const Directions: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
      {(['n', 'ne', 'e', 'se', 's', 'sw', 'w', 'nw'] as const).map((direction) => (
        <Tooltip key={direction} text={`Direction ${direction}`} direction={direction}>
          <Button size="sm">{direction}</Button>
        </Tooltip>
      ))}
    </div>
  ),
}

export const WithKeybindingHint: Story = {
  args: { text: 'Search jobs', keybindingHint: 'Control+K', children: <Button>Search</Button> },
}
