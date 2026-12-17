import type { Meta, StoryObj } from '@storybook/react-vite'
import { BannerOverviewPage } from './BannerOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Banner/Overview',
  component: BannerOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/banner' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof BannerOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
