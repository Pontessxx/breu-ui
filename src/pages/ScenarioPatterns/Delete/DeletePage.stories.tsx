import type { Meta, StoryObj } from '@storybook/react-vite'
import { ToastProvider } from '../../../components/molecules/Toast/ToastProvider.tsx'
import { DeletePage } from './DeletePage.tsx'

const meta = {
  title: 'Pages/Scenario Patterns/Delete',
  component: DeletePage,
  parameters: { layout: 'fullscreen', route: '/scenario-patterns/delete' },
  decorators: [(Story) => <ToastProvider><div style={{ padding: '1.75rem' }}><Story /></div></ToastProvider>],
} satisfies Meta<typeof DeletePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
