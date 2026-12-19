import { Atom, Blocks, BookOpen, LayoutTemplate, Palette, Webhook } from 'lucide-react'
import { Card } from '../components/molecules/Card/Card.tsx'
import './WelcomeSections.scss'

const SECTIONS = [
  { icon: Palette, title: 'Foundations', text: 'Colors, type, spacing, shape, sizes and icons: what everything else is built from.', path: '/docs/foundations-colors--docs' },
  { icon: Atom, title: 'Atoms', text: 'The smallest pieces: Button, TextInput, Checkbox, Label.', path: '/docs/atoms-button--docs' },
  { icon: Blocks, title: 'Molecules', text: 'A few atoms working together: Dialog, ActionMenu, FormControl.', path: '/docs/molecules-dialog--docs' },
  { icon: LayoutTemplate, title: 'Organisms and templates', text: 'Complete blocks, such as Table, and the frame of an app.', path: '/docs/organisms-table--docs' },
  { icon: BookOpen, title: 'Guidelines', text: 'When to use each component, when not to, and how it behaves.', path: '/story/pages-components-overview--default' },
  { icon: Webhook, title: 'Hooks', text: 'The behavior behind the components, ready to reuse.', path: '/story/pages-hooks-overview--default' },
]

/** Os atalhos da página Welcome. `_top` sai do quadro da página e troca a story no menu. */
export function WelcomeSections() {
  return (
    <ul className="welcome-sections">
      {SECTIONS.map(({ icon: Icon, title, text, path }) => (
        <li key={title}>
          <Card>
            <Card.Body>
              <Icon className="welcome-sections__icon" aria-hidden="true" />
              <Card.Heading as="h3">
                <a className="card__link" href={`./?path=${path}`} target="_top">
                  {title}
                </a>
              </Card.Heading>
              <Card.Description>{text}</Card.Description>
            </Card.Body>
          </Card>
        </li>
      ))}
    </ul>
  )
}
