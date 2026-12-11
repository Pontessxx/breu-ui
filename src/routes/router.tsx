import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '../components/templates/AppLayout/AppLayout.tsx'
import { Home } from '../pages/Home/Home.tsx'
import { ColorPage } from '../pages/Primitives/Color/ColorPage.tsx'
import { SizePage } from '../pages/Primitives/Size/SizePage.tsx'
import { TypographyPage } from '../pages/Primitives/Typography/TypographyPage.tsx'
import { Placeholder } from '../pages/Placeholder/Placeholder.tsx'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/primitives/color', element: <ColorPage /> },
      { path: '/primitives/size', element: <SizePage /> },
      { path: '/primitives/typography', element: <TypographyPage /> },
      { path: '*', element: <Placeholder /> },
    ],
  },
])
