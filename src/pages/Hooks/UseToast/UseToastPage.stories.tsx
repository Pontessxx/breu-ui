import type { Meta, StoryObj } from '@storybook/react-vite'
import { ToastProvider } from '../../../components/molecules/Toast/ToastProvider.tsx'
import { UseToastPage } from './UseToastPage.tsx'

const meta = {
  title: 'Pages/Hooks/useToast',
  component: UseToastPage,
  parameters: { layout: 'fullscreen', route: '/hooks/useToast' },
  decorators: [(Story) => <ToastProvider><div style={{ padding: '1.75rem' }}><Story /></div></ToastProvider>],
} satisfies Meta<typeof UseToastPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
