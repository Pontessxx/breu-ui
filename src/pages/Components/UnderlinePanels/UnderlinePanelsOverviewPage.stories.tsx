import type { Meta, StoryObj } from '@storybook/react-vite'
import { UnderlinePanelsOverviewPage } from './UnderlinePanelsOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/UnderlinePanels/Overview',
  component: UnderlinePanelsOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/underlinepanels' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UnderlinePanelsOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
