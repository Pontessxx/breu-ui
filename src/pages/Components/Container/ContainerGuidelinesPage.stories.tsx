import type { Meta, StoryObj } from '@storybook/react-vite'
import { ContainerGuidelinesPage } from './ContainerGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Container/Guidelines',
  component: ContainerGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/container/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ContainerGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
