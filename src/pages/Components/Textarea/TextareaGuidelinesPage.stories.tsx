import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextareaGuidelinesPage } from './TextareaGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Textarea/Guidelines',
  component: TextareaGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/textarea/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TextareaGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
