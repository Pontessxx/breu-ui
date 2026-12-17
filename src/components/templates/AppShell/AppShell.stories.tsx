import type { Meta, StoryObj } from '@storybook/react-vite'
import { AppShellExample } from '../../../pages/Components/AppShell/AppShellExample.tsx'
import { AppShell } from './AppShell.tsx'

const meta = { title: 'Templates/AppShell', component: AppShell, parameters: { layout: 'fullscreen' } } satisfies Meta<typeof AppShell>

export default meta
type Story = StoryObj

export const Default: Story = { render: () => <AppShellExample /> }
