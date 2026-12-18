import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseKeyboardShortcutPage } from './UseKeyboardShortcutPage.tsx'

const meta = {
  title: 'Pages/Hooks/useKeyboardShortcut',
  component: UseKeyboardShortcutPage,
  parameters: { layout: 'fullscreen', route: '/hooks/useKeyboardShortcut' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseKeyboardShortcutPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
