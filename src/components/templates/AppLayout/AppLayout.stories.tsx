import type { Meta, StoryObj } from '@storybook/react-vite'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { Home } from '../../../pages/Home/Home.tsx'
import { AppLayout } from './AppLayout.tsx'

/** O `AppLayout` usa `ScrollRestoration`, que só funciona num router de dados. */
const router = createMemoryRouter([{ element: <AppLayout />, children: [{ path: '*', element: <Home /> }] }])

const meta = {
  title: 'Templates/AppLayout',
  component: AppLayout,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', ownRouter: true },
  render: () => <RouterProvider router={router} />,
} satisfies Meta<typeof AppLayout>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
