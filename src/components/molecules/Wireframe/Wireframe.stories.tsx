import type { Meta, StoryObj } from '@storybook/react-vite'
import { Wireframe, WireframeRow } from './Wireframe.tsx'

const meta = { title: 'Molecules/Wireframe', component: Wireframe } satisfies Meta<typeof Wireframe>

export default meta
type Story = StoryObj<typeof meta>

export const ParentDetail: Story = {
  args: { title: 'Regular', size: 'regular', regions: [{ kind: 'nav', label: 'Nav' }, { kind: 'content', label: 'Content' }] },
  render: (args) => (
    <WireframeRow>
      <Wireframe {...args} />
      <Wireframe
        title="Narrow"
        size="narrow"
        regions={[{ kind: 'content', children: [{ kind: 'bar', label: 'Back' }, { kind: 'content', label: 'Content' }] }]}
      />
    </WireframeRow>
  ),
}
