import type { Meta, StoryObj } from '@storybook/react-vite'
import { LinkOverviewPage } from './LinkOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Link/Overview',
  component: LinkOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/link' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof LinkOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
