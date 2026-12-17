import type { Meta, StoryObj } from '@storybook/react-vite'
import { SkeletonBoxOverviewPage } from './SkeletonBoxOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/SkeletonBox/Overview',
  component: SkeletonBoxOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/skeletonbox' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SkeletonBoxOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
