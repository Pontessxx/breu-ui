import type { Meta, StoryObj } from '@storybook/react-vite'
import { DocsSection } from '../../molecules/DocsSection/DocsSection.tsx'
import { DocsPage } from './DocsPage.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Templates/DocsPage',
  component: DocsPage,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'title', 'description', 'children'),
    noControl('children'),
  ),
  parameters: { layout: 'fullscreen', route: '/primitives/color' },
  args: {
    title: 'Color',
    description: 'An overview of all available color CSS variables',
    children: null,
  },
  render: (args) => (
    <DocsPage {...args}>
      <DocsSection id="semantic" title="Semantic">
        <p>Content goes here.</p>
      </DocsSection>
    </DocsPage>
  ),
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof DocsPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
