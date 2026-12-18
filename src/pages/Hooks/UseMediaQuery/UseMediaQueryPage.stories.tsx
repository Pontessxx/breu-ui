import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseMediaQueryPage } from './UseMediaQueryPage.tsx'

const meta = {
  title: 'Pages/Hooks/useMediaQuery',
  component: UseMediaQueryPage,
  parameters: { layout: 'fullscreen', route: '/hooks/useMediaQuery' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseMediaQueryPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
