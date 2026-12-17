import type { Meta, StoryObj } from '@storybook/react-vite'
import { AvatarGuidelinesPage } from './AvatarGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Avatar/Guidelines',
  component: AvatarGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/avatar/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof AvatarGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
