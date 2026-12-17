import { Link } from '../../../components/atoms/Link/Link.tsx'
import { Card } from '../../../components/molecules/Card/Card.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'
import { componentGroups } from '../components.ts'
import './ComponentsPage.scss'

// As fotos ficam em src/assets/components/<slug>.png (ou .webp, .jpg, .svg). Com <slug>-dark.png, o tema escuro usa essa.
const photos = import.meta.glob<string>('../../../assets/components/*.{png,webp,jpg,jpeg,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
})

function photoOf(slug: string) {
  const find = (name: string) => Object.entries(photos).find(([path]) => path.split('/').pop()?.replace(/\.[a-z]+$/, '') === name)?.[1]
  const light = find(slug)
  return light ? { light, dark: find(`${slug}-dark`) } : undefined
}

export function ComponentsPage() {
  return (
    <DocsPage title="Components" description="Reusable, accessible building blocks for designing and building Breu interfaces">
      <p>
        Each component page has three parts: an overview with live examples and the props, guidelines on when and how to use
        it, and accessibility. Components without a link have no page yet. For the status of each one, see{' '}
        <Link inline to="/component-status">Component status</Link>.
      </p>
      {componentGroups.map((group) => (
        <DocsSection key={group.title} id={group.title.toLowerCase().replace(/\s+/g, '-')} title={group.title}>
          <ul className="components-grid">
            {group.items.map((item) => {
              const photo = photoOf(item.slug)
              return (
              <li key={item.name}>
                <Card disabled={!item.docs}>
                  {photo && <Card.Image src={photo.light} darkSrc={photo.dark} />}
                  <Card.Body>
                    <Card.Heading to={item.docs ? `/components/${item.slug}` : undefined}>{item.name}</Card.Heading>
                    <Card.Description>{item.description}</Card.Description>
                  </Card.Body>
                  {!item.docs && <Card.Footer>Documentation coming soon</Card.Footer>}
                </Card>
              </li>
              )
            })}
          </ul>
        </DocsSection>
      ))}
    </DocsPage>
  )
}
