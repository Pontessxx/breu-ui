import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextareaOverviewPage } from './TextareaOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Textarea/Overview',
  component: TextareaOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/textarea' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TextareaOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
