import type { Meta, StoryObj } from '@storybook/react-vite'
import { OverlayOverviewPage } from './OverlayOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Overlay/Overview',
  component: OverlayOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/overlay' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof OverlayOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
