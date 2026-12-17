import type { Meta, StoryObj } from '@storybook/react-vite'
import { StackOverviewPage } from './StackOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Stack/Overview',
  component: StackOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/stack' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof StackOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
