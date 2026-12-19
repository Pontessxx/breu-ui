import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from '../../atoms/Avatar/Avatar.tsx'
import { AvatarStack } from './AvatarStack.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const people = ['Ana Souza', 'Bruno Lima', 'Carla Dias', 'Diego Alves', 'Elisa Rocha']
const children = people.map((name) => <Avatar key={name} alt={name} size="md" />)

const meta = {
  title: 'Molecules/AvatarStack',
  component: AvatarStack,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Accessibility', 'aria-label'),
    inCategory('Content', 'children'),
    inCategory('Appearance', 'variant', 'shape', 'size', 'alignRight'),
    inCategory('Behavior', 'disableExpand'),
    noControl('children'),
  ),
  args: { children, 'aria-label': 'Interviewers' },
} satisfies Meta<typeof AvatarStack>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Stack: Story = { args: { variant: 'stack' } }
export const Square: Story = { args: { shape: 'square' } }
export const Borderless: Story = {
  args: { children: people.map((name) => <Avatar key={name} alt={name} size="md" border={false} />) },
}
