import type { Meta, StoryObj } from '@storybook/react-vite'
import { DocsExample } from './DocsExample.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/DocsExample',
  component: DocsExample,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('Appearance', 'narrow', 'layout'),
    noControl('children'),
  ),
} satisfies Meta<typeof DocsExample>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { children: 'An example goes here.' } }
