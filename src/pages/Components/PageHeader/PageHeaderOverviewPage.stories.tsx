import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageHeaderOverviewPage } from './PageHeaderOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/PageHeader/Overview',
  component: PageHeaderOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/pageheader' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof PageHeaderOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
