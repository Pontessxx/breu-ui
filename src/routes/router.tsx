import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '../components/templates/AppLayout/AppLayout.tsx'
import { Home } from '../pages/Home/Home.tsx'
import { ColorPage } from '../pages/Primitives/Color/ColorPage.tsx'
import { SizePage } from '../pages/Primitives/Size/SizePage.tsx'
import { TypographyPage } from '../pages/Primitives/Typography/TypographyPage.tsx'
import { TokenNamesPage } from '../pages/Primitives/TokenNames/TokenNamesPage.tsx'
import { ColorUsagePage } from '../pages/Foundations/ColorUsage/ColorUsagePage.tsx'
import { TypographyUsagePage } from '../pages/Foundations/Typography/TypographyUsagePage.tsx'
import { LayoutPage } from '../pages/Foundations/Layout/LayoutPage.tsx'
import { IconsPage } from '../pages/Foundations/Icons/IconsPage.tsx'
import { InstallationPage } from '../pages/React/Installation/InstallationPage.tsx'
import { ThemingPage } from '../pages/React/Theming/ThemingPage.tsx'
import { DataVisualizationPage } from '../pages/UIPatterns/DataVisualization/DataVisualizationPage.tsx'
import { NavigationPage } from '../pages/UIPatterns/Navigation/NavigationPage.tsx'
import { NotificationMessagingPage } from '../pages/UIPatterns/NotificationMessaging/NotificationMessagingPage.tsx'
import { FormsPage } from '../pages/UIPatterns/Forms/FormsPage.tsx'
import { SavingPage } from '../pages/UIPatterns/Saving/SavingPage.tsx'
import { LoadingPage } from '../pages/UIPatterns/Loading/LoadingPage.tsx'
import { Placeholder } from '../pages/Placeholder/Placeholder.tsx'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/foundations/colors', element: <ColorUsagePage /> },
      { path: '/foundations/typography', element: <TypographyUsagePage /> },
      { path: '/foundations/layout', element: <LayoutPage /> },
      { path: '/foundations/icons', element: <IconsPage /> },
      { path: '/react/installation', element: <InstallationPage /> },
      { path: '/react/theming', element: <ThemingPage /> },
      { path: '/patterns/data-visualization', element: <DataVisualizationPage /> },
      { path: '/patterns/navigation', element: <NavigationPage /> },
      { path: '/patterns/notification-messaging', element: <NotificationMessagingPage /> },
      { path: '/patterns/loading', element: <LoadingPage /> },
      { path: '/patterns/saving', element: <SavingPage /> },
      { path: '/patterns/forms', element: <FormsPage /> },
      { path: '/primitives/color', element: <ColorPage /> },
      { path: '/primitives/size', element: <SizePage /> },
      { path: '/primitives/typography', element: <TypographyPage /> },
      { path: '/primitives/token-names', element: <TokenNamesPage /> },
      { path: '*', element: <Placeholder /> },
    ],
  },
])
