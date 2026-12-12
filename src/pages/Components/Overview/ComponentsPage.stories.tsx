import type { Meta, StoryObj } from '@storybook/react-vite'
import { ComponentsPage } from './ComponentsPage.tsx'

const meta = {
  title: 'Pages/Components/Overview',
  component: ComponentsPage,
  parameters: { layout: 'fullscreen', route: '/components' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ComponentsPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
