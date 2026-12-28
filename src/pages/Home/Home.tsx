import { Reveal } from '../../components/atoms/Reveal/Reveal.tsx'
import { Card } from '../../components/molecules/Card/Card.tsx'
import { Hero } from '../../components/organisms/Hero/Hero.tsx'
import { Moodboard } from '../../components/organisms/Moodboard/Moodboard.tsx'
import { STORYBOOK_URL } from '../../config.ts'
import './Home.scss'

// Texto de exemplo: troque pelo conteúdo real do Breu.
const cards = [
  { title: 'Getting started', description: 'Standards, guidelines, and tools to get started with Breu.', to: '/react/installation' },
  { title: 'Components', description: 'Design and development guidelines for Breu components.', to: '/components' },
  { title: 'Primitives', description: 'Design tokens for color, spacing, and typography.', to: '/primitives/color' },
  { title: 'Patterns', description: 'Design guidelines covering common user workflows.', to: '/patterns/navigation' },
  { title: 'Icons', description: 'Lucide icons, from 1rem up.', to: '/foundations/icons' },
  // Fora do app: um link comum, não uma rota do router.
  { title: 'Storybook', description: 'Every component live, in light and dark, with its tests.', href: `${STORYBOOK_URL}/` },
]

export function Home() {
  return (
    <div className="home">
      <Hero />
      <ul className="home__cards">
        {cards.map((card, index) => (
          <Reveal as="li" key={card.title} index={index} replay>
            <Card>
              <Card.Body>
                <Card.Heading to={card.to} href={card.href}>{card.title}</Card.Heading>
                <Card.Description>{card.description}</Card.Description>
              </Card.Body>
            </Card>
          </Reveal>
        ))}
      </ul>
      <Moodboard />
    </div>
  )
}
