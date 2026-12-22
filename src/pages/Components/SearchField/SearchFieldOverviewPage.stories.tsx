import type { Meta, StoryObj } from '@storybook/react-vite'
import { SearchFieldOverviewPage } from './SearchFieldOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/SearchField/Overview',
  component: SearchFieldOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/searchfield' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SearchFieldOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
