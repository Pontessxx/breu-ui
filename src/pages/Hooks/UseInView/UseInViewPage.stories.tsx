import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseInViewPage } from './UseInViewPage.tsx'

const meta = {
  title: 'Pages/Hooks/useInView',
  component: UseInViewPage,
  parameters: { layout: 'fullscreen', route: '/hooks/useInView' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseInViewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
