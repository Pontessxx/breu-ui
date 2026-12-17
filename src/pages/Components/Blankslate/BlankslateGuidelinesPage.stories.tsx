import type { Meta, StoryObj } from '@storybook/react-vite'
import { BlankslateGuidelinesPage } from './BlankslateGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Blankslate/Guidelines',
  component: BlankslateGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/blankslate/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof BlankslateGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
