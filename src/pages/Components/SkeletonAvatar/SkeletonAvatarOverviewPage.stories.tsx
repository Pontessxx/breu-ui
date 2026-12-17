import type { Meta, StoryObj } from '@storybook/react-vite'
import { SkeletonAvatarOverviewPage } from './SkeletonAvatarOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/SkeletonAvatar/Overview',
  component: SkeletonAvatarOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/skeletonavatar' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SkeletonAvatarOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
