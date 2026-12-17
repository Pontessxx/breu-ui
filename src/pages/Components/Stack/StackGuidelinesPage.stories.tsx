import type { Meta, StoryObj } from '@storybook/react-vite'
import { StackGuidelinesPage } from './StackGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Stack/Guidelines',
  component: StackGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/stack/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof StackGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
