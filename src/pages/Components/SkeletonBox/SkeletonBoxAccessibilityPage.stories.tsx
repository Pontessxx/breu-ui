import type { Meta, StoryObj } from '@storybook/react-vite'
import { SkeletonBoxAccessibilityPage } from './SkeletonBoxAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/SkeletonBox/Accessibility',
  component: SkeletonBoxAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/skeletonbox/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SkeletonBoxAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
