import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextInputWithTokensGuidelinesPage } from './TextInputWithTokensGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/TextInputWithTokens/Guidelines',
  component: TextInputWithTokensGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/textinputwithtokens/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TextInputWithTokensGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
