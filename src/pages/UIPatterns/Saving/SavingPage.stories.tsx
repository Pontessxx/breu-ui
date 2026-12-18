import type { Meta, StoryObj } from '@storybook/react-vite'
import { ToastProvider } from '../../../components/molecules/Toast/ToastProvider.tsx'
import { SavingPage } from './SavingPage.tsx'

const meta = {
  title: 'Pages/UI Patterns/Saving',
  component: SavingPage,
  parameters: { layout: 'fullscreen', route: '/patterns/saving' },
  decorators: [(Story) => <ToastProvider><div style={{ padding: '1.75rem' }}><Story /></div></ToastProvider>],
} satisfies Meta<typeof SavingPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
