import type { Meta, StoryObj } from '@storybook/react-vite'
import { AnchoredOverlayGuidelinesPage } from './AnchoredOverlayGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/AnchoredOverlay/Guidelines',
  component: AnchoredOverlayGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/anchoredoverlay/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof AnchoredOverlayGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
