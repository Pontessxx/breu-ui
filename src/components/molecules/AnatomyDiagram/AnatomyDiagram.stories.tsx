import type { Meta, StoryObj } from '@storybook/react-vite'
import { AnatomyDiagram } from './AnatomyDiagram.tsx'

const meta = { title: 'Molecules/AnatomyDiagram', component: AnatomyDiagram } satisfies Meta<typeof AnatomyDiagram>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { label: 'Example', rows: [{ left: 'Label', children: 'Name' }, { left: 'Input', right: 'Value', children: 'Mona' }] },
}
