import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioGuidelinesPage } from './RadioGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Radio/Guidelines',
  component: RadioGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/radio/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof RadioGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
