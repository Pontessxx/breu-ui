import type { Meta, StoryObj } from '@storybook/react-vite'
import { PasswordInputOverviewPage } from './PasswordInputOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/PasswordInput/Overview',
  component: PasswordInputOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/passwordinput' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof PasswordInputOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
