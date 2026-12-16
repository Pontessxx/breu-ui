import type { Meta, StoryObj } from '@storybook/react-vite'
import { OverlayGuidelinesPage } from './OverlayGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Overlay/Guidelines',
  component: OverlayGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/overlay/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof OverlayGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
