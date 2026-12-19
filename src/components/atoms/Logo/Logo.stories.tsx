import type { Meta, StoryObj } from '@storybook/react-vite'
import { Logo } from './Logo.tsx'
import { argTypes, inCategory } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Atoms/Logo',
  component: Logo,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Appearance', 'size'),
  ),
} satisfies Meta<typeof Logo>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Large: Story = { args: { size: '8rem' } }
