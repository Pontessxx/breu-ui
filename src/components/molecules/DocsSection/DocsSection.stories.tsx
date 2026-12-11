import type { Meta, StoryObj } from '@storybook/react-vite'
import { DocsSection, DocsSubsection } from './DocsSection.tsx'

const meta = {
  title: 'Molecules/DocsSection',
  component: DocsSection,
  tags: ['autodocs'],
  args: { id: 'semantic', title: 'Semantic', children: null },
} satisfies Meta<typeof DocsSection>

export default meta
type Story = StoryObj<typeof meta>

export const WithSubsections: Story = {
  render: (args) => (
    <DocsSection {...args}>
      <p>Components use only these.</p>
      <DocsSubsection id="text" title="Text">
        <p>Reading hierarchy.</p>
      </DocsSubsection>
    </DocsSection>
  ),
}
