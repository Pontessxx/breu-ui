import type { Meta, StoryObj } from '@storybook/react-vite'
import { CheckboxAccessibilityPage } from './CheckboxAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Checkbox/Accessibility',
  component: CheckboxAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/checkbox/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CheckboxAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
