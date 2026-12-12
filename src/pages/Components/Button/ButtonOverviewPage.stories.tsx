import type { Meta, StoryObj } from '@storybook/react-vite'
import { ButtonOverviewPage } from './ButtonOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Button/Overview',
  component: ButtonOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/button' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ButtonOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
