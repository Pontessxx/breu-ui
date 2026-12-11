import type { Meta, StoryObj } from '@storybook/react-vite'
import { NavigationPage } from './NavigationPage.tsx'

const meta = {
  title: 'Pages/UI Patterns/Navigation',
  component: NavigationPage,
  parameters: { layout: 'fullscreen', route: '/patterns/navigation' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof NavigationPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
