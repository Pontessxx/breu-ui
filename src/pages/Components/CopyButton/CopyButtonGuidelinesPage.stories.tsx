import type { Meta, StoryObj } from '@storybook/react-vite'
import { CopyButtonGuidelinesPage } from './CopyButtonGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/CopyButton/Guidelines',
  component: CopyButtonGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/copybutton/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CopyButtonGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
