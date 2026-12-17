import type { Meta, StoryObj } from '@storybook/react-vite'
import { SpinnerAccessibilityPage } from './SpinnerAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Spinner/Accessibility',
  component: SpinnerAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/spinner/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SpinnerAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
