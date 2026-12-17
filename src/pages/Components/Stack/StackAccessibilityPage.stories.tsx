import type { Meta, StoryObj } from '@storybook/react-vite'
import { StackAccessibilityPage } from './StackAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Stack/Accessibility',
  component: StackAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/stack/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof StackAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
