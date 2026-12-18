import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseSafeTimeoutPage } from './UseSafeTimeoutPage.tsx'

const meta = {
  title: 'Pages/Hooks/useSafeTimeout',
  component: UseSafeTimeoutPage,
  parameters: { layout: 'fullscreen', route: '/hooks/useSafeTimeout' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseSafeTimeoutPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
