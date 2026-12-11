import type { Meta, StoryObj } from '@storybook/react-vite'
import { DocsSection } from '../../molecules/DocsSection/DocsSection.tsx'
import { DocsPage } from './DocsPage.tsx'

const meta = {
  title: 'Templates/DocsPage',
  component: DocsPage,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', route: '/primitives/color' },
  args: {
    title: 'Color',
    description: 'An overview of all available color CSS variables',
    children: (
      <DocsSection id="semantic" title="Semantic">
        <p>Content goes here.</p>
      </DocsSection>
    ),
  },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof DocsPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
