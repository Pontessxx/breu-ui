import type { Meta, StoryObj } from '@storybook/react-vite'
import { DialogAccessibilityPage } from './DialogAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Dialog/Accessibility',
  component: DialogAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/dialog/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof DialogAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
