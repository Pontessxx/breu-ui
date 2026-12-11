import type { Meta, StoryObj } from '@storybook/react-vite'
import { InstallationPage } from './InstallationPage.tsx'

const meta = {
  title: 'Pages/React/Installation',
  component: InstallationPage,
  parameters: { layout: 'fullscreen', route: '/react/installation' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof InstallationPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
