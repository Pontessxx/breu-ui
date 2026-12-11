import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '../components/templates/AppLayout/AppLayout.tsx'
import { Home } from '../pages/Home/Home.tsx'
import { Placeholder } from '../pages/Placeholder/Placeholder.tsx'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '*', element: <Placeholder /> },
    ],
  },
])
