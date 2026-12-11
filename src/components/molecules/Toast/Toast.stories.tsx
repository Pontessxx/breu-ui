import type { Meta, StoryObj } from '@storybook/react-vite'
import { Toast } from './Toast.tsx'

const meta = { title: 'Molecules/Toast', component: Toast } satisfies Meta<typeof Toast>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { children: 'Application archived' } }
export const WithUndo: Story = { args: { children: 'Application archived', undo: true } }
