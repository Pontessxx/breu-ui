import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconsPage } from './IconsPage.tsx'

const meta = {
  title: 'Pages/Foundations/Icons',
  component: IconsPage,
  parameters: { layout: 'fullscreen', route: '/foundations/icons' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof IconsPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
