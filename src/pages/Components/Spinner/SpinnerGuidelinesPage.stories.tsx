import type { Meta, StoryObj } from '@storybook/react-vite'
import { SpinnerGuidelinesPage } from './SpinnerGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Spinner/Guidelines',
  component: SpinnerGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/spinner/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SpinnerGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
