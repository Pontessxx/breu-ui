import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioGroupAccessibilityPage } from './RadioGroupAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/RadioGroup/Accessibility',
  component: RadioGroupAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/radiogroup/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof RadioGroupAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
