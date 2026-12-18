import type { Meta, StoryObj } from '@storybook/react-vite'
import { UnderlinePanelsGuidelinesPage } from './UnderlinePanelsGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/UnderlinePanels/Guidelines',
  component: UnderlinePanelsGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/underlinepanels/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UnderlinePanelsGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
