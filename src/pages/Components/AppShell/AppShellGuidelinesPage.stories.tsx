import type { Meta, StoryObj } from '@storybook/react-vite'
import { AppShellGuidelinesPage } from './AppShellGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/AppShell/Guidelines',
  component: AppShellGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/appshell/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof AppShellGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
