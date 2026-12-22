import type { Meta, StoryObj } from '@storybook/react-vite'
import { CodeGuidelinesPage } from './CodeGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Code/Guidelines',
  component: CodeGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/code/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CodeGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
