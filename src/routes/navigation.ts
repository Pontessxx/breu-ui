import type { LucideIcon } from 'lucide-react'
import { documentedComponents } from '../pages/Components/components.ts'

/**
 * `icon` é opcional: cada item mostra ou não o seu.
 * `subpages`: o item continua marcado nas páginas dentro dele, como as abas de um componente.
 */
export type NavLeaf = { label: string; to: string; icon?: LucideIcon; subpages?: boolean }
export type NavParent = { label: string; icon?: LucideIcon; children: NavLeaf[] }
export type NavEntry = NavLeaf | NavParent
/** Com `to`, o título da seção vira um link para a página de visão geral dela. */
export type NavSection = { title: string; to?: string; items: NavEntry[] }

export const isParent = (entry: NavEntry): entry is NavParent => 'children' in entry

// Conteúdo de exemplo: troque pelas páginas reais do Breu.
export const navigation: NavSection[] = [
  {
    title: 'Getting Started',
    items: [
      { label: 'Introduction', to: '/' },
      { label: 'Component status', to: '/component-status' },
      {
        label: 'Foundations',
        children: [
          { label: 'Color usage', to: '/foundations/colors' },
          { label: 'Typography', to: '/foundations/typography' },
          { label: 'Layout', to: '/foundations/layout' },
          { label: 'Icons', to: '/foundations/icons' },
        ],
      },
      {
        label: 'React',
        children: [
          { label: 'Installation', to: '/react/installation' },
          { label: 'Theming', to: '/react/theming' },
        ],
      },
    ],
  },
  {
    title: 'Primitives',
    items: [
      { label: 'Color', to: '/primitives/color' },
      { label: 'Size', to: '/primitives/size' },
      { label: 'Typography', to: '/primitives/typography' },
      { label: 'Token names', to: '/primitives/token-names' },
    ],
  },
  {
    title: 'Components',
    to: '/components',
    items: documentedComponents.map((component) => ({
      label: component.name,
      to: `/components/${component.slug}`,
      subpages: true,
    })),
  },
  {
    title: 'UI Patterns',
    to: '/patterns',
    items: [
      { label: 'Data Visualization', to: '/patterns/data-visualization' },
      { label: 'Dates, numbers and currency', to: '/patterns/dates-numbers-currency' },
      { label: 'Empty states', to: '/patterns/empty-states' },
      { label: 'Errors and degraded states', to: '/patterns/errors-and-degraded-states' },
      { label: 'Forms', to: '/patterns/forms' },
      { label: 'Loading', to: '/patterns/loading' },
      { label: 'Navigation', to: '/patterns/navigation' },
      { label: 'Notification messaging', to: '/patterns/notification-messaging' },
      { label: 'Progressive disclosure', to: '/patterns/progressive-disclosure' },
      { label: 'Responsive layout', to: '/patterns/responsive-layout' },
      { label: 'Saving', to: '/patterns/saving' },
      { label: 'Tables and lists', to: '/patterns/tables-and-lists' },
    ],
  },
  {
    title: 'Scenario Patterns',
    to: '/scenario-patterns',
    items: [
      { label: 'Copy', to: '/scenario-patterns/copy' },
      { label: 'Create', to: '/scenario-patterns/create' },
      { label: 'Customize', to: '/scenario-patterns/customize' },
      { label: 'Delegate', to: '/scenario-patterns/delegate' },
      { label: 'Delete', to: '/scenario-patterns/delete' },
      { label: 'Edit', to: '/scenario-patterns/edit' },
      { label: 'Filter', to: '/scenario-patterns/filter' },
      { label: 'Search', to: '/scenario-patterns/search' },
      { label: 'View', to: '/scenario-patterns/view' },
    ],
  },
  {
    title: 'Hooks',
    to: '/hooks',
    items: [
      { label: 'useClickOutside', to: '/hooks/useClickOutside' },
      { label: 'useConfirm', to: '/hooks/useConfirm' },
      { label: 'useFocusTrap', to: '/hooks/useFocusTrap' },
      { label: 'useMediaQuery', to: '/hooks/useMediaQuery' },
      { label: 'useOnEscapePress', to: '/hooks/useOnEscapePress' },
      { label: 'useResizeObserver', to: '/hooks/useResizeObserver' },
      { label: 'useSafeTimeout', to: '/hooks/useSafeTimeout' },
      { label: 'useTheme', to: '/hooks/useTheme' },
      { label: 'useToast', to: '/hooks/useToast' },
    ],
  },
]

/** Nomes que levam até a página: seção ou grupo, e o item. */
export function findTrail(pathname: string): string[] | null {
  for (const section of navigation) {
    for (const entry of section.items) {
      if (isParent(entry)) {
        const child = entry.children.find((c) => c.to === pathname)
        if (child) return [entry.label, child.label]
      } else if (entry.to === pathname || (entry.subpages && pathname.startsWith(`${entry.to}/`))) {
        return [section.title, entry.label]
      }
    }
  }
  return null
}

/** Filtra por texto. Grupo cujo nome bate mostra todos os filhos. */
export function filterNavigation(query: string, source: NavSection[] = navigation): NavSection[] {
  const q = query.trim().toLowerCase()
  if (!q) return source
  const hit = (label: string) => label.toLowerCase().includes(q)

  return source
    .map((section) => ({
      ...section,
      items: section.items.flatMap((entry): NavEntry[] => {
        if (!isParent(entry)) return hit(entry.label) ? [entry] : []
        if (hit(entry.label)) return [entry]
        const children = entry.children.filter((c) => hit(c.label))
        return children.length ? [{ ...entry, children }] : []
      }),
    }))
    .filter((section) => section.items.length > 0)
}
