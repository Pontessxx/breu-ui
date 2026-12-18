import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseConfirmPage } from './UseConfirmPage.tsx'

const meta = {
  title: 'Pages/Hooks/useConfirm',
  component: UseConfirmPage,
  parameters: { layout: 'fullscreen', route: '/hooks/useConfirm' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseConfirmPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
