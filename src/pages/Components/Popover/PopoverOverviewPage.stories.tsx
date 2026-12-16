import type { Meta, StoryObj } from '@storybook/react-vite'
import { PopoverOverviewPage } from './PopoverOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Popover/Overview',
  component: PopoverOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/popover' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof PopoverOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
