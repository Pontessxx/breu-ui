import type { Meta, StoryObj } from '@storybook/react-vite'
import { TableOverviewPage } from './TableOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Table/Overview',
  component: TableOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/table' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TableOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
