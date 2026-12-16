import type { Meta, StoryObj } from '@storybook/react-vite'
import { TooltipOverviewPage } from './TooltipOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Tooltip/Overview',
  component: TooltipOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/tooltip' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TooltipOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
