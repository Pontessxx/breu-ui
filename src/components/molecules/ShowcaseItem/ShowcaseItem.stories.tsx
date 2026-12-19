import type { Meta, StoryObj } from '@storybook/react-vite'
import { ShowcaseItem } from './ShowcaseItem.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/ShowcaseItem',
  component: ShowcaseItem,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'title', 'caption', 'children'),
    inCategory('Appearance', 'tone', 'wide'),
    noControl('children'),
  ),
} satisfies Meta<typeof ShowcaseItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { title: 'Text input', children: 'Content' } }
export const Do: Story = { args: { title: 'Do', tone: 'do', caption: 'Stack the controls', children: 'Content' } }
