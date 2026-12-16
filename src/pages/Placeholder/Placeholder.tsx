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
      <Breadcrumbs>
        <Breadcrumbs.Item to="/">Home</Breadcrumbs.Item>
        {trail.map((label, index) => (
          <Breadcrumbs.Item key={label} selected={index === trail.length - 1}>
            {label}
          </Breadcrumbs.Item>
        ))}
      </Breadcrumbs>
      <h1 className="placeholder__title">{title}</h1>
    </>
  )
}
