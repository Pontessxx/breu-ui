import type { Meta, StoryObj } from '@storybook/react-vite'
import { ButtonGuidelinesPage } from './ButtonGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Button/Guidelines',
  component: ButtonGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/button/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ButtonGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
