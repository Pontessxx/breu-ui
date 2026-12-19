import type { Meta, StoryObj } from '@storybook/react-vite'
import { AnatomyDiagram } from './AnatomyDiagram.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/AnatomyDiagram',
  component: AnatomyDiagram,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'label', 'rows'),
    noControl('rows'),
  ),
} satisfies Meta<typeof AnatomyDiagram>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { label: 'Example', rows: [{ left: 'Label', children: 'Name' }, { left: 'Input', right: 'Value', children: 'Mona' }] },
}
