import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProgressiveDisclosurePage } from './ProgressiveDisclosurePage.tsx'

const meta = {
  title: 'Pages/UI Patterns/Progressive disclosure',
  component: ProgressiveDisclosurePage,
  parameters: { layout: 'fullscreen', route: '/patterns/progressive-disclosure' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ProgressiveDisclosurePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
