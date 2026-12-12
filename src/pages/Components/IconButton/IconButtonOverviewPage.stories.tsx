import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconButtonOverviewPage } from './IconButtonOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/IconButton/Overview',
  component: IconButtonOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/iconbutton' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof IconButtonOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
