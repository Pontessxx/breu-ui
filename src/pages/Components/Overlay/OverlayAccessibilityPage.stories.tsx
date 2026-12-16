import type { Meta, StoryObj } from '@storybook/react-vite'
import { OverlayAccessibilityPage } from './OverlayAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Overlay/Accessibility',
  component: OverlayAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/overlay/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof OverlayAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
