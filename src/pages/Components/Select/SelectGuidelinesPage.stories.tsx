import type { Meta, StoryObj } from '@storybook/react-vite'
import { SelectGuidelinesPage } from './SelectGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Select/Guidelines',
  component: SelectGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/select/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SelectGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
