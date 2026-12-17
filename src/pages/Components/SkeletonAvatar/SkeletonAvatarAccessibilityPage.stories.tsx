import type { Meta, StoryObj } from '@storybook/react-vite'
import { SkeletonAvatarAccessibilityPage } from './SkeletonAvatarAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/SkeletonAvatar/Accessibility',
  component: SkeletonAvatarAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/skeletonavatar/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SkeletonAvatarAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
