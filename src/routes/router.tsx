import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '../components/templates/AppLayout/AppLayout.tsx'
import { Home } from '../pages/Home/Home.tsx'
import { ColorPage } from '../pages/Primitives/Color/ColorPage.tsx'
import { Placeholder } from '../pages/Placeholder/Placeholder.tsx'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/primitives/color', element: <ColorPage /> },
      { path: '*', element: <Placeholder /> },
    ],
  },
])
