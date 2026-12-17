import type { Meta, StoryObj } from '@storybook/react-vite'
import { CounterLabelOverviewPage } from './CounterLabelOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/CounterLabel/Overview',
  component: CounterLabelOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/counterlabel' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CounterLabelOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
