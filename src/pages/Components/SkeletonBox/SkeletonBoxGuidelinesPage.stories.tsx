import type { Meta, StoryObj } from '@storybook/react-vite'
import { SkeletonBoxGuidelinesPage } from './SkeletonBoxGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/SkeletonBox/Guidelines',
  component: SkeletonBoxGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/skeletonbox/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SkeletonBoxGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
