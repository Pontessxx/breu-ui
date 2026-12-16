import type { Meta, StoryObj } from '@storybook/react-vite'
import { UIPatternsPage } from './UIPatternsPage.tsx'

const meta = {
  title: 'Pages/UI Patterns/Overview',
  component: UIPatternsPage,
  parameters: { layout: 'fullscreen', route: '/patterns' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UIPatternsPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
