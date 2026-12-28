import type { Meta, StoryObj } from '@storybook/react-vite'
import { PasswordRulesOverviewPage } from './PasswordRulesOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/PasswordRules/Overview',
  component: PasswordRulesOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/passwordrules' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof PasswordRulesOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
