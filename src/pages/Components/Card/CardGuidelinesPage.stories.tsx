import type { Meta, StoryObj } from '@storybook/react-vite'
import { CardGuidelinesPage } from './CardGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Card/Guidelines',
  component: CardGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/card/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CardGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
