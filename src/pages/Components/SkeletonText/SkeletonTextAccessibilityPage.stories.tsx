import type { Meta, StoryObj } from '@storybook/react-vite'
import { SkeletonTextAccessibilityPage } from './SkeletonTextAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/SkeletonText/Accessibility',
  component: SkeletonTextAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/skeletontext/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SkeletonTextAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
