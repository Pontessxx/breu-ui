import type { Meta, StoryObj } from '@storybook/react-vite'
import { ContainerAccessibilityPage } from './ContainerAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Container/Accessibility',
  component: ContainerAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/container/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ContainerAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
