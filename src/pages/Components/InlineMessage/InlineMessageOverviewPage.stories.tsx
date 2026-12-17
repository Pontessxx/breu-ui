import type { Meta, StoryObj } from '@storybook/react-vite'
import { InlineMessageOverviewPage } from './InlineMessageOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/InlineMessage/Overview',
  component: InlineMessageOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/inlinemessage' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof InlineMessageOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
