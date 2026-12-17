import type { Meta, StoryObj } from '@storybook/react-vite'
import { SkeletonAvatarGuidelinesPage } from './SkeletonAvatarGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/SkeletonAvatar/Guidelines',
  component: SkeletonAvatarGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/skeletonavatar/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SkeletonAvatarGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
