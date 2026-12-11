import type { Meta, StoryObj } from '@storybook/react-vite'
import { Route, Routes } from 'react-router-dom'
import { Home } from '../../../pages/Home/Home.tsx'
import { AppLayout } from './AppLayout.tsx'

const meta = {
  title: 'Templates/AppLayout',
  component: AppLayout,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  ),
} satisfies Meta<typeof AppLayout>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
