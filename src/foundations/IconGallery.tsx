import {
  ArrowDown, ArrowLeft, ArrowUp, ArrowUpDown, Calendar, Check, ChevronDown, ChevronLeft, ChevronRight, CircleCheck, CircleX,
  CloudOff, Copy, Ellipsis, EllipsisVertical, ExternalLink, Info, Minus, Moon, Search, Sparkles, Sun, TrendingDown, TrendingUp,
  TriangleAlert, User, X, type LucideIcon,
} from 'lucide-react'
import { Code } from '../components/atoms/Code/Code.tsx'
import './IconGallery.scss'

type Entry = { name: string; Icon: LucideIcon; use: string }

const groups: { title: string; icons: Entry[] }[] = [
  {
    title: 'Actions',
    icons: [
      { name: 'Search', Icon: Search, use: 'Search' },
      { name: 'Copy', Icon: Copy, use: 'Copy a value' },
      { name: 'X', Icon: X, use: 'Close, dismiss or remove' },
      { name: 'Calendar', Icon: Calendar, use: 'Pick a date' },
      { name: 'EllipsisVertical', Icon: EllipsisVertical, use: 'More actions' },
      { name: 'Ellipsis', Icon: Ellipsis, use: 'Hidden items in a row' },
    ],
  },
  {
    title: 'Navigation',
    icons: [
      { name: 'ChevronDown', Icon: ChevronDown, use: 'Opens a list or a panel' },
      { name: 'ChevronRight', Icon: ChevronRight, use: 'Next, or one level deeper' },
      { name: 'ChevronLeft', Icon: ChevronLeft, use: 'Previous' },
      { name: 'ArrowLeft', Icon: ArrowLeft, use: 'Back to the parent page' },
      { name: 'ExternalLink', Icon: ExternalLink, use: 'Leaves the site' },
    ],
  },
  {
    title: 'Status',
    icons: [
      { name: 'Check', Icon: Check, use: 'Selected, or done' },
      { name: 'Minus', Icon: Minus, use: 'Partly selected, or no change' },
      { name: 'Info', Icon: Info, use: 'Information' },
      { name: 'CircleCheck', Icon: CircleCheck, use: 'Success' },
      { name: 'TriangleAlert', Icon: TriangleAlert, use: 'Warning' },
      { name: 'CircleX', Icon: CircleX, use: 'Error' },
      { name: 'CloudOff', Icon: CloudOff, use: 'Unavailable' },
      { name: 'Sparkles', Icon: Sparkles, use: 'Recommendation' },
    ],
  },
  {
    title: 'Data and people',
    icons: [
      { name: 'TrendingUp', Icon: TrendingUp, use: 'A value went up' },
      { name: 'TrendingDown', Icon: TrendingDown, use: 'A value went down' },
      { name: 'ArrowUp', Icon: ArrowUp, use: 'Sorted, ascending' },
      { name: 'ArrowDown', Icon: ArrowDown, use: 'Sorted, descending' },
      { name: 'ArrowUpDown', Icon: ArrowUpDown, use: 'Can be sorted' },
      { name: 'User', Icon: User, use: 'A person without a photo' },
    ],
  },
  {
    title: 'Theme',
    icons: [
      { name: 'Sun', Icon: Sun, use: 'Light theme' },
      { name: 'Moon', Icon: Moon, use: 'Dark theme' },
    ],
  },
]

/** Os ícones que os componentes usam, com o significado de cada um. Aparece no site e no Storybook. */
export function IconGallery() {
  return (
    <div className="icon-gallery">
      {groups.map(({ title, icons }) => (
        <section key={title} className="icon-gallery__group" aria-label={title}>
          <p className="icon-gallery__title">{title}</p>
          <ul className="icon-gallery__list">
            {icons.map(({ name, Icon, use }) => (
              <li key={name} className="icon-gallery__item">
                <Icon size="var(--icon-lg)" aria-hidden="true" />
                <Code size="sm">{name}</Code>
                <span className="icon-gallery__use">{use}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
