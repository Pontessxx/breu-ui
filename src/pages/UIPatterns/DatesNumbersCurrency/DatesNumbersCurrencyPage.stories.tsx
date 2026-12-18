import type { Meta, StoryObj } from '@storybook/react-vite'
import { DatesNumbersCurrencyPage } from './DatesNumbersCurrencyPage.tsx'

const meta = {
  title: 'Pages/UI Patterns/Dates, numbers and currency',
  component: DatesNumbersCurrencyPage,
  parameters: { layout: 'fullscreen', route: '/patterns/dates-numbers-currency' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof DatesNumbersCurrencyPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
