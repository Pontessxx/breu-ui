import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseCopyToClipboardPage } from './UseCopyToClipboardPage.tsx'

const meta = {
  title: 'Pages/Hooks/useCopyToClipboard',
  component: UseCopyToClipboardPage,
  parameters: { layout: 'fullscreen', route: '/hooks/useCopyToClipboard' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseCopyToClipboardPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
