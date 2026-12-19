import type { Meta, StoryObj } from '@storybook/react-vite'
import { Archive, Plus } from 'lucide-react'
import { Blankslate } from './Blankslate.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const content = (
  <>
    <Blankslate.Visual>
      <Archive />
    </Blankslate.Visual>
    <Blankslate.Heading>No jobs yet</Blankslate.Heading>
    <Blankslate.Description>Save a job to follow it from application to offer.</Blankslate.Description>
    <Blankslate.PrimaryAction leadingVisual={Plus}>Add a job</Blankslate.PrimaryAction>
    <Blankslate.SecondaryAction href="#">Learn about tracking</Blankslate.SecondaryAction>
  </>
)

const meta = {
  title: 'Molecules/Blankslate',
  component: Blankslate,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('Appearance', 'size', 'border', 'narrow', 'spacious'),
    noControl('children'),
  ),
  args: { children: content },
} satisfies Meta<typeof Blankslate>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Bordered: Story = { args: { border: true } }
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg', spacious: true } }
export const Narrow: Story = { args: { narrow: true, border: true } }
