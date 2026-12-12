import type { Meta, StoryObj } from '@storybook/react-vite'
import { ButtonAccessibilityPage } from './ButtonAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Button/Accessibility',
  component: ButtonAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/button/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ButtonAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
