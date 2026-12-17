import type { Meta, StoryObj } from '@storybook/react-vite'
import { AvatarStackAccessibilityPage } from './AvatarStackAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/AvatarStack/Accessibility',
  component: AvatarStackAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/avatarstack/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof AvatarStackAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
