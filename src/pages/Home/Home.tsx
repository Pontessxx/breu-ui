import { Card } from '../../components/molecules/Card/Card.tsx'
import { Hero } from '../../components/organisms/Hero/Hero.tsx'
import './Home.scss'

// Texto de exemplo: troque pelo conteúdo real do Breu.
const cards = [
  { title: 'Getting started', description: 'Standards, guidelines, and tools to get started with Breu.', to: '/react/installation' },
  { title: 'Components', description: 'Design and development guidelines for Breu components.', to: '/component-status' },
  { title: 'Primitives', description: 'Design tokens for color, spacing, and typography.', to: '/primitives/color' },
  { title: 'Patterns', description: 'Design guidelines covering common user workflows.', to: '/patterns/navigation' },
  { title: 'Icons', description: 'Lucide icons with a 2px stroke, from 16px up.', to: '/foundations/icons' },
  { title: 'Contributing', description: 'Guidelines for contributing to the Breu library.', to: '/contributing' },
]

export function Home() {
  return (
    <div className="home">
      <Hero />
      <ul className="home__cards">
        {cards.map((card) => (
          <li key={card.title}>
            <Card {...card} />
          </li>
        ))}
      </ul>
    </div>
  )
}
