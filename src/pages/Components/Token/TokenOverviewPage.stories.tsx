import type { Meta, StoryObj } from '@storybook/react-vite'
import { TokenOverviewPage } from './TokenOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Token/Overview',
  component: TokenOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/token' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TokenOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
