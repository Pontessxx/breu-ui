import type { Meta, StoryObj } from '@storybook/react-vite'
import { LoadingPage } from './LoadingPage.tsx'

const meta = {
  title: 'Pages/UI Patterns/Loading',
  component: LoadingPage,
  parameters: { layout: 'fullscreen', route: '/patterns/loading' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof LoadingPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
