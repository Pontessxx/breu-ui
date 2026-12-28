import type { Meta, StoryObj } from '@storybook/react-vite'
import { PasswordInputAccessibilityPage } from './PasswordInputAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/PasswordInput/Accessibility',
  component: PasswordInputAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/passwordinput/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof PasswordInputAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
