import type { Meta, StoryObj } from '@storybook/react-vite'
import { ToastProvider } from '../../../components/molecules/Toast/ToastProvider.tsx'
import { ToastGuidelinesPage } from './ToastGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Toast/Guidelines',
  component: ToastGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/toast/guidelines' },
  decorators: [(Story) => <ToastProvider><div style={{ padding: '1.75rem' }}><Story /></div></ToastProvider>],
} satisfies Meta<typeof ToastGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
