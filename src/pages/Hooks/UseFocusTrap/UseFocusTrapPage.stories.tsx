import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseFocusTrapPage } from './UseFocusTrapPage.tsx'

const meta = {
  title: 'Pages/Hooks/useFocusTrap',
  component: UseFocusTrapPage,
  parameters: { layout: 'fullscreen', route: '/hooks/useFocusTrap' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseFocusTrapPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
