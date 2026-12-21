import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from './Avatar.tsx'
import { AVATAR_SIZES } from './sizes.ts'
import { argTypes, inCategory } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Atoms/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'src', 'name'),
    inCategory('Appearance', 'size', 'square', 'border', 'color', 'textColor'),
    inCategory('Accessibility', 'alt'),
  ),
  args: { alt: 'Ana Souza' },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Bordered: Story = { args: { border: true } }

/** `color` takes any Breu color for the background of the initials. `textColor` picks the color of the initials. */
export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
      <Avatar alt="Ana Souza" color="violet-subtle" textColor="violet" />
      <Avatar alt="Bruno Lima" color="success-subtle" textColor="success" />
      <Avatar alt="Carla Dias" color="info-subtle" textColor="info" />
      <Avatar alt="Daniel Reis" color="accent" />
    </div>
  ),
}
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
      {AVATAR_SIZES.map((size) => (
        <Avatar key={size} size={size} alt="Ana Souza" />
      ))}
      <Avatar size="xl" square alt="Nubank" />
    </div>
  ),
}
