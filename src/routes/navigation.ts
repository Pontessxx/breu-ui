export type NavLeaf = { label: string; to: string }
export type NavParent = { label: string; children: NavLeaf[] }
export type NavEntry = NavLeaf | NavParent
export type NavSection = { title: string; items: NavEntry[] }

export const isParent = (entry: NavEntry): entry is NavParent => 'children' in entry

// Conteúdo de exemplo: troque pelas páginas reais do Breu.
export const navigation: NavSection[] = [
  {
    title: 'Getting Started',
    items: [
      { label: 'Introduction', to: '/' },
      { label: 'Component status', to: '/component-status' },
      { label: 'Contributing', to: '/contributing' },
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
    title: 'UI Patterns',
    items: [
      { label: 'Data Visualization', to: '/patterns/data-visualization' },
      { label: 'Forms', to: '/patterns/forms' },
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
      } else if (entry.to === pathname) {
        return [section.title, entry.label]
      }
    }
  }
  return null
}

/** Filtra por texto. Grupo cujo nome bate mostra todos os filhos. */
export function filterNavigation(query: string): NavSection[] {
  const q = query.trim().toLowerCase()
  if (!q) return navigation
  const hit = (label: string) => label.toLowerCase().includes(q)

  return navigation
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
