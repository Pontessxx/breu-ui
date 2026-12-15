import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextInputWithTokensOverviewPage } from './TextInputWithTokensOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/TextInputWithTokens/Overview',
  component: TextInputWithTokensOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/textinputwithtokens' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TextInputWithTokensOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
