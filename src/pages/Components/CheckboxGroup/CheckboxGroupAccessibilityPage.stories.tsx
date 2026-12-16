import type { Meta, StoryObj } from '@storybook/react-vite'
import { CheckboxGroupAccessibilityPage } from './CheckboxGroupAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/CheckboxGroup/Accessibility',
  component: CheckboxGroupAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/checkboxgroup/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CheckboxGroupAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
