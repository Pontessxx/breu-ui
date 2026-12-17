import type { Meta, StoryObj } from '@storybook/react-vite'
import { ToastProvider } from '../../../components/molecules/Toast/ToastProvider.tsx'
import { ToastAccessibilityPage } from './ToastAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Toast/Accessibility',
  component: ToastAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/toast/accessibility' },
  decorators: [(Story) => <ToastProvider><div style={{ padding: '1.75rem' }}><Story /></div></ToastProvider>],
} satisfies Meta<typeof ToastAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
