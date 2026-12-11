import { useLocation } from 'react-router-dom'
import { Breadcrumbs } from '../../components/molecules/Breadcrumbs/Breadcrumbs.tsx'
import { findTrail } from '../../routes/navigation.ts'
import './Placeholder.scss'

/** Página provisória: serve para navegar até que a real exista. */
export function Placeholder() {
  const { pathname } = useLocation()
  const trail = findTrail(pathname) ?? ['Not found']
  const title = trail.length === 1 ? 'Page not found' : trail[trail.length - 1]

  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, ...trail.map((label) => ({ label }))]} />
      <h1 className="placeholder__title">{title}</h1>
    </>
  )
}
