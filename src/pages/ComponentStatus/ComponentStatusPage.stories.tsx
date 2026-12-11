import type { Meta, StoryObj } from '@storybook/react-vite'
import { ComponentStatusPage } from './ComponentStatusPage.tsx'

const meta = {
  title: 'Pages/Component status',
  component: ComponentStatusPage,
  parameters: { layout: 'fullscreen', route: '/component-status' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ComponentStatusPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
