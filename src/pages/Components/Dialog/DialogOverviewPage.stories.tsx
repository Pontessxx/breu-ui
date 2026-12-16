import type { Meta, StoryObj } from '@storybook/react-vite'
import { DialogOverviewPage } from './DialogOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Dialog/Overview',
  component: DialogOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/dialog' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof DialogOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
