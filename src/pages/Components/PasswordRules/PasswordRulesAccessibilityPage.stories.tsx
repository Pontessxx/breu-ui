import type { Meta, StoryObj } from '@storybook/react-vite'
import { PasswordRulesAccessibilityPage } from './PasswordRulesAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/PasswordRules/Accessibility',
  component: PasswordRulesAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/passwordrules/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof PasswordRulesAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
