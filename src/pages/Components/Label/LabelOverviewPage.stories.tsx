import type { Meta, StoryObj } from '@storybook/react-vite'
import { LabelOverviewPage } from './LabelOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Label/Overview',
  component: LabelOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/label' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof LabelOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
