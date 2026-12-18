import type { Meta, StoryObj } from '@storybook/react-vite'
import { Calendar, Layers, Send } from 'lucide-react'
import { UnderlinePanels } from './UnderlinePanels.tsx'

const meta = {
  title: 'Molecules/UnderlinePanels',
  component: UnderlinePanels,
  tags: ['autodocs'],
  args: { 'aria-label': 'Applications', children: null },
  decorators: [(Story) => <div style={{ width: 'min(28rem, 100%)' }}><Story /></div>],
} satisfies Meta<typeof UnderlinePanels>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <UnderlinePanels {...args}>
      <UnderlinePanels.Tab leadingVisual={Layers} counter={24}>
        All
      </UnderlinePanels.Tab>
      <UnderlinePanels.Tab leadingVisual={Send} counter={12}>
        Applied
      </UnderlinePanels.Tab>
      <UnderlinePanels.Tab leadingVisual={Calendar} counter={5}>
        Interviews
      </UnderlinePanels.Tab>
      <UnderlinePanels.Panel>24 applications in total.</UnderlinePanels.Panel>
      <UnderlinePanels.Panel>12 applications awaiting a reply.</UnderlinePanels.Panel>
      <UnderlinePanels.Panel>5 interviews scheduled.</UnderlinePanels.Panel>
    </UnderlinePanels>
  ),
}
