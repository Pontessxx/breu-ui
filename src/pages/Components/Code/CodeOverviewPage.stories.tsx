import type { Meta, StoryObj } from '@storybook/react-vite'
import { CodeOverviewPage } from './CodeOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Code/Overview',
  component: CodeOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/code' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CodeOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
