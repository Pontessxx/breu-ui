import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProgressBarAccessibilityPage } from './ProgressBarAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/ProgressBar/Accessibility',
  component: ProgressBarAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/progressbar/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ProgressBarAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
