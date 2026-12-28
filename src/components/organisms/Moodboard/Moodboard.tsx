import arc from '../../../assets/home/arc.webp'
import forestMist from '../../../assets/home/forest-mist.webp'
import iconEyes from '../../../assets/home/icon-eyes.webp'
import iconForest from '../../../assets/home/icon-forest.webp'
import iconMountains from '../../../assets/home/icon-mountains.webp'
import iconPattern from '../../../assets/home/icon-pattern.webp'
import iconShapes from '../../../assets/home/icon-shapes.webp'
import pantherMoon from '../../../assets/home/panther-moon.webp'
import pattern from '../../../assets/home/pattern.webp'
import peak from '../../../assets/home/peak.webp'
import pines from '../../../assets/home/pines.webp'
import { Reveal } from '../../atoms/Reveal/Reveal.tsx'
import { Stack } from '../../atoms/Stack/Stack.tsx'
import './Moodboard.scss'

// `focus` é o ponto da foto que nunca pode ser cortado.
const tiles = [
  { area: 'f', src: pantherMoon, focus: '45% 45%', width: 1672, height: 941 },
  { area: 'a', src: peak, focus: '50% 40%', width: 1672, height: 941 },
  { area: 'b', src: arc, focus: '70% 30%', width: 1672, height: 941 },
  { area: 'c', src: pines, focus: '30% 50%', width: 1672, height: 941 },
  { area: 'd', src: pattern, focus: '20% 60%', width: 1672, height: 941 },
  { area: 'e', src: forestMist, focus: '50% 55%', width: 1672, height: 941 },
]

const elements = [
  { title: 'Panther eyes', description: 'Focus and presence', icon: iconEyes },
  { title: 'Mountains', description: 'Overcoming and resilience', icon: iconMountains },
  { title: 'Forest', description: 'Connection and balance', icon: iconForest },
  { title: 'Subtle shapes', description: 'Identity and unity', icon: iconShapes },
  { title: 'Panther pattern', description: 'Recognition and strength', icon: iconPattern },
]

/** The brand imagery: a mosaic of photos and, below it, what each one stands for. */
export function Moodboard() {
  return (
    <section className="moodboard" aria-labelledby="moodboard-title">
      <div className="moodboard__grid">
        {tiles.map((tile, index) => (
          <Reveal key={tile.area} index={index} replay className={`moodboard__tile moodboard__tile--${tile.area}`}>
            <img className="moodboard__image" src={tile.src} width={tile.width} height={tile.height} alt="" loading="lazy" style={{ objectPosition: tile.focus }} />
          </Reveal>
        ))}
      </div>
      <div className="moodboard__legend">
        <Reveal replay>
        <Stack gap="xs" className="moodboard__intro">
          <h2 id="moodboard-title" className="moodboard__title">DS elements</h2>
          <p className="moodboard__text">Images that reinforce the brand identity, bringing depth, mystery and sophistication.</p>
        </Stack>
        </Reveal>
        <ul className="moodboard__elements">
          {elements.map((item, index) => (
            <Reveal as="li" key={item.title} index={index} replay className="moodboard__element">
              <img className="moodboard__icon" src={item.icon} alt="" loading="lazy" />
              <span className="moodboard__name">{item.title}</span>
              <span className="moodboard__note">{item.description}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
