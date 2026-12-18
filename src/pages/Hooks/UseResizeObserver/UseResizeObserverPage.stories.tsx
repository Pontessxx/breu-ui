import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseResizeObserverPage } from './UseResizeObserverPage.tsx'

const meta = {
  title: 'Pages/Hooks/useResizeObserver',
  component: UseResizeObserverPage,
  parameters: { layout: 'fullscreen', route: '/hooks/useResizeObserver' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseResizeObserverPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
