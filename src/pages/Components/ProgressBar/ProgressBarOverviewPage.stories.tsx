import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProgressBarOverviewPage } from './ProgressBarOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/ProgressBar/Overview',
  component: ProgressBarOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/progressbar' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ProgressBarOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
