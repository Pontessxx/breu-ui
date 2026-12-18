import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmptyStatesPage } from './EmptyStatesPage.tsx'

const meta = {
  title: 'Pages/UI Patterns/Empty states',
  component: EmptyStatesPage,
  parameters: { layout: 'fullscreen', route: '/patterns/empty-states' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof EmptyStatesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
