import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconButtonAccessibilityPage } from './IconButtonAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/IconButton/Accessibility',
  component: IconButtonAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/iconbutton/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof IconButtonAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
