import type { Meta, StoryObj } from '@storybook/react-vite'
import { PasswordInputGuidelinesPage } from './PasswordInputGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/PasswordInput/Guidelines',
  component: PasswordInputGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/passwordinput/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof PasswordInputGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
