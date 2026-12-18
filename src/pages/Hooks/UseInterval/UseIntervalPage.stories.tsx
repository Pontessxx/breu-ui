import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseIntervalPage } from './UseIntervalPage.tsx'

const meta = {
  title: 'Pages/Hooks/useInterval',
  component: UseIntervalPage,
  parameters: { layout: 'fullscreen', route: '/hooks/useInterval' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseIntervalPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
