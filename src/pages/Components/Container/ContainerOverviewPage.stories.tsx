import type { Meta, StoryObj } from '@storybook/react-vite'
import { ContainerOverviewPage } from './ContainerOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Container/Overview',
  component: ContainerOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/container' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ContainerOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
