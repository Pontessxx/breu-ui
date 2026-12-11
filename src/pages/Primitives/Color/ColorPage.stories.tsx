import type { Meta, StoryObj } from '@storybook/react-vite'
import { ColorPage } from './ColorPage.tsx'

const meta = {
  title: 'Pages/Primitives/Color',
  component: ColorPage,
  parameters: { layout: 'fullscreen', route: '/primitives/color' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ColorPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
