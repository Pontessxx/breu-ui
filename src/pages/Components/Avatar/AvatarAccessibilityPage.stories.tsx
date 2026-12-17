import type { Meta, StoryObj } from '@storybook/react-vite'
import { AvatarAccessibilityPage } from './AvatarAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Avatar/Accessibility',
  component: AvatarAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/avatar/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof AvatarAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
