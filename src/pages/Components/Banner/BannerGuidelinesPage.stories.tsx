import type { Meta, StoryObj } from '@storybook/react-vite'
import { BannerGuidelinesPage } from './BannerGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Banner/Guidelines',
  component: BannerGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/banner/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof BannerGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
