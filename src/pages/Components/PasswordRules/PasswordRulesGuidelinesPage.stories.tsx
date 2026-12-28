import type { Meta, StoryObj } from '@storybook/react-vite'
import { PasswordRulesGuidelinesPage } from './PasswordRulesGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/PasswordRules/Guidelines',
  component: PasswordRulesGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/passwordrules/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof PasswordRulesGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
