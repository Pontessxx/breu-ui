import type { Meta, StoryObj } from '@storybook/react-vite'
import { DocsSection, DocsSubsection } from './DocsSection.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/DocsSection',
  component: DocsSection,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'title', 'children'),
    inCategory('Behavior', 'id'),
    noControl('children'),
  ),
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
