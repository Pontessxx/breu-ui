import type { Meta, StoryObj } from '@storybook/react-vite'
import { SkeletonTextGuidelinesPage } from './SkeletonTextGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/SkeletonText/Guidelines',
  component: SkeletonTextGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/skeletontext/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SkeletonTextGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
