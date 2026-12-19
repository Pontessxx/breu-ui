import type { Meta, StoryObj } from '@storybook/react-vite'
import { a11yExceptions, repeatedLandmarks } from '../../../stories/a11y.ts'
import { BannerOverviewPage } from './BannerOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Banner/Overview',
  component: BannerOverviewPage,
  parameters: { a11y: a11yExceptions(repeatedLandmarks), layout: 'fullscreen', route: '/components/banner' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof BannerOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
