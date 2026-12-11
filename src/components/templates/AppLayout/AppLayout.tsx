import { Outlet, ScrollRestoration } from 'react-router-dom'
import { Header } from '../../organisms/Header/Header.tsx'
import { Sidebar } from '../../organisms/Sidebar/Sidebar.tsx'
import './AppLayout.scss'

export function AppLayout() {
  return (
    <div className="app-layout">
      <Header />
      <div className="app-layout__body">
        <Sidebar title="Product UI Icons" />
        <main className="app-layout__main">
          <Outlet />
        </main>
      </div>
      <ScrollRestoration />
    </div>
  )
}
