import type { Meta, StoryObj } from '@storybook/react-vite'
import { SkeletonTextOverviewPage } from './SkeletonTextOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/SkeletonText/Overview',
  component: SkeletonTextOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/skeletontext' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SkeletonTextOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
