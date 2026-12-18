import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseReducedMotionPage } from './UseReducedMotionPage.tsx'

const meta = {
  title: 'Pages/Hooks/useReducedMotion',
  component: UseReducedMotionPage,
  parameters: { layout: 'fullscreen', route: '/hooks/useReducedMotion' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseReducedMotionPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
