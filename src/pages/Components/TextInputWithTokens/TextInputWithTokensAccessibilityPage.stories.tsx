import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextInputWithTokensAccessibilityPage } from './TextInputWithTokensAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/TextInputWithTokens/Accessibility',
  component: TextInputWithTokensAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/textinputwithtokens/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TextInputWithTokensAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
