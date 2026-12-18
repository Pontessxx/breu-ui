import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseOnEscapePressPage } from './UseOnEscapePressPage.tsx'

const meta = {
  title: 'Pages/Hooks/useOnEscapePress',
  component: UseOnEscapePressPage,
  parameters: { layout: 'fullscreen', route: '/hooks/useOnEscapePress' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseOnEscapePressPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
