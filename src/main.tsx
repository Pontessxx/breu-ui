import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { ToastProvider } from './components/molecules/Toast/ToastProvider.tsx'
import { router } from './routes/router.tsx'
import { initTheme } from './theme/theme.ts'
import './styles/tokens/tokens.css'
import './styles/main.scss'

initTheme()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>
  </StrictMode>,
)
