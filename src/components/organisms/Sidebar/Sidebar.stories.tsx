import type { Meta, StoryObj } from '@storybook/react-vite'
import { Sidebar } from './Sidebar.tsx'

const meta = {
  title: 'Organisms/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  args: { title: 'Product UI Icons' },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Sidebar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** Com um item aberto e ativo, por causa da rota. */
export const WithActivePage: Story = { parameters: { route: '/foundations/colors' } }
