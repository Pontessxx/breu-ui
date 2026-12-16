import type { Meta, StoryObj } from '@storybook/react-vite'
import { AnchoredOverlayAccessibilityPage } from './AnchoredOverlayAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/AnchoredOverlay/Accessibility',
  component: AnchoredOverlayAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/anchoredoverlay/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof AnchoredOverlayAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
