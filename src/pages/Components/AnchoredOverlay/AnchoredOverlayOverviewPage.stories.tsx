import type { Meta, StoryObj } from '@storybook/react-vite'
import { AnchoredOverlayOverviewPage } from './AnchoredOverlayOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/AnchoredOverlay/Overview',
  component: AnchoredOverlayOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/anchoredoverlay' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof AnchoredOverlayOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
