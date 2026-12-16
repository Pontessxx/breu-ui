import type { Meta, StoryObj } from '@storybook/react-vite'
import { NavListGuidelinesPage } from './NavListGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/NavList/Guidelines',
  component: NavListGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/navlist/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof NavListGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
