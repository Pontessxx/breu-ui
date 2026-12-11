import type { Meta, StoryObj } from '@storybook/react-vite'
import { ThemingPage } from './ThemingPage.tsx'

const meta = {
  title: 'Pages/React/Theming',
  component: ThemingPage,
  parameters: { layout: 'fullscreen', route: '/react/theming' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ThemingPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
