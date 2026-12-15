import type { Meta, StoryObj } from '@storybook/react-vite'
import { SelectOverviewPage } from './SelectOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Select/Overview',
  component: SelectOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/select' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SelectOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
