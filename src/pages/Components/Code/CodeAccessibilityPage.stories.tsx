import type { Meta, StoryObj } from '@storybook/react-vite'
import { CodeAccessibilityPage } from './CodeAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Code/Accessibility',
  component: CodeAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/code/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CodeAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
