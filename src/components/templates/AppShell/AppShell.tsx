import { MoreHorizontal, Plus, Search } from 'lucide-react'
import { createContext, isValidElement, useContext, useEffect, useId, useRef, useState, type HTMLAttributes, type MouseEvent, type ReactElement, type ReactNode } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useMediaQuery } from '../../../hooks/useMediaQuery.ts'
import { Button, type Visual } from '../../atoms/Button/Button.tsx'
import { IconButton } from '../../atoms/IconButton/IconButton.tsx'
import { ActionList } from '../../molecules/ActionList/ActionList.tsx'
import { ActionMenu } from '../../molecules/ActionMenu/ActionMenu.tsx'
import { Dialog } from '../../molecules/Dialog/Dialog.tsx'
import { Tooltip } from '../../molecules/Tooltip/Tooltip.tsx'
import { flattenChildren } from '../../../utils/children.ts'
import './AppShell.scss'

/** The shape of the navigation: a bottom bar (phone), an icon rail (tablet) or a sidebar. */
type Form = 'bar' | 'rail' | 'side'

const MainId = createContext('')
const NavForm = createContext<Form>('side')

/** How many places the bottom bar has, counting the main action and "More". */
const BAR_SLOTS = 5

type AppShellProps = HTMLAttributes<HTMLDivElement> & {
  /** `AppShell.Header`, `AppShell.Nav` and `AppShell.Main`. */
  children: ReactNode
}

/** The frame of an app: header, navigation and content. The navigation changes shape with the screen width. */
export function AppShell({ children, className = '', ...props }: AppShellProps) {
  const mainId = useId()
  return (
    <MainId.Provider value={mainId}>
      <div {...props} className={`app-shell ${className}`.trim()}>
        <a
          className="app-shell__skip"
          href={`#${mainId}`}
          onClick={(event) => {
            // Só o foco muda: o endereço é do roteador.
            event.preventDefault()
            document.getElementById(mainId)?.focus()
          }}
        >
          Skip to content
        </a>
        {children}
      </div>
    </MainId.Provider>
  )
}

/** The bar at the top, always in view: the name of the app, the search and what is always at hand. */
function Header({ className = '', ...props }: HTMLAttributes<HTMLElement>) {
  return <header {...props} className={`app-shell__header ${className}`.trim()} />
}

type SearchProps = {
  /** The name of the search: of the icon and of the screen it opens on phones. */
  label?: string
  /** The field, usually a `SearchField`. */
  children: ReactNode
}

/**
 * The header search. On wide screens, the field is in the header. On phones, it becomes an icon that opens the field full
 * screen, as in the DS. Pass the field (a `SearchField`) as a child: its state belongs to the consumer.
 */
function HeaderSearch({ label = 'Search', children }: SearchProps) {
  const wide = useMediaQuery('(min-width: 48rem)')
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const body = useRef<HTMLDivElement>(null)

  // Ao abrir, o cursor já está no campo.
  useEffect(() => {
    if (!open) return
    // Depois de o diálogo pôr o foco no primeiro botão dele.
    const frame = requestAnimationFrame(() => body.current?.querySelector('input')?.focus())
    return () => cancelAnimationFrame(frame)
  }, [open])

  if (wide) return <div className="app-shell__search">{children}</div>
  return (
    <>
      <IconButton ref={trigger} icon={Search} variant="ghost" aria-label={label} onClick={() => setOpen(true)} className="app-shell__search-trigger" />
      {open && (
        <Dialog position="fullscreen" aria-label={label} returnFocusRef={trigger} onClose={() => setOpen(false)}>
          <Dialog.Header>
            <Dialog.Title>{label}</Dialog.Title>
          </Dialog.Header>
          <Dialog.Body>
            <div ref={body}>{children}</div>
          </Dialog.Body>
        </Dialog>
      )}
    </>
  )
}

/** The content of the page. It is the `main` landmark, where "Skip to content" goes. */
function Main({ className = '', ...props }: HTMLAttributes<HTMLElement>) {
  const id = useContext(MainId)
  return <main {...props} id={id} tabIndex={-1} className={`app-shell__main ${className}`.trim()} />
}

type NavItemProps = {
  /** The address of the destination. */
  to: string
  /** The icon. On the rail, it shows alone. */
  icon: Visual
  /** Only marked on the exact address, not on the pages under it. This is the default for `/`. */
  end?: boolean
  /** The name of the destination. Short: it has to fit under the icon on phones. */
  children: string
}

/** A destination. Outside `AppShell.Nav` it is not drawn. */
function NavItem({ to, icon: Icon, end = to === '/', children }: NavItemProps) {
  const form = useContext(NavForm)
  const link = (
    <NavLink to={to} end={end} className="app-shell__item" aria-label={form === 'rail' ? children : undefined}>
      <Icon className="app-shell__icon" aria-hidden="true" />
      {form !== 'rail' && <span className="app-shell__label">{children}</span>}
    </NavLink>
  )
  // No trilho só há o ícone: o nome aparece na dica.
  return form === 'rail' ? (
    <Tooltip text={children} type="label" direction="e">
      {link}
    </Tooltip>
  ) : (
    link
  )
}

type NavActionProps = {
  /** Defaults to a plus sign. */
  icon?: Visual
  /** Called when it is pressed. */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  /** What the action does, such as "New entry". */
  children: string
}

/** The app's main action. On phones it sits at the center of the bar; on larger screens, at the top of the navigation. */
function NavAction({ icon = Plus, onClick, children }: NavActionProps) {
  const form = useContext(NavForm)
  if (form === 'side') {
    return (
      <Button variant="primary" block leadingVisual={icon} onClick={onClick} className="app-shell__action">
        {children}
      </Button>
    )
  }
  return <IconButton variant="primary" size="lg" icon={icon} aria-label={children} onClick={onClick} className="app-shell__action" />
}

NavItem.navPart = 'item'
NavAction.navPart = 'action'

/** The items that do not fit in the bottom bar, in a menu. */
function More({ items }: { items: ReactElement<NavItemProps>[] }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const active = items.some((item) => pathname === item.props.to || pathname.startsWith(`${item.props.to}/`))
  return (
    <ActionMenu>
      <ActionMenu.Anchor>
        <button type="button" className={`app-shell__item${active ? ' active' : ''}`}>
          <MoreHorizontal className="app-shell__icon" aria-hidden="true" />
          <span className="app-shell__label">More</span>
        </button>
      </ActionMenu.Anchor>
      <ActionMenu.Overlay aria-label="More destinations">
        <ActionList>
          {items.map((item) => (
            <ActionList.Item key={item.props.to} onSelect={() => navigate(item.props.to)}>
              {item.props.children}
            </ActionList.Item>
          ))}
        </ActionList>
      </ActionMenu.Overlay>
    </ActionMenu>
  )
}

type NavProps = HTMLAttributes<HTMLElement> & {
  /** `AppShell.NavItem` and, at most, one `AppShell.NavAction`. */
  children: ReactNode
  /** The name of the navigation, for screen readers. Defaults to "Main". */
  'aria-label'?: string
}

/** The navigation: a sidebar, an icon rail or a bottom bar, by the width of the screen. */
function Nav({ children, className = '', 'aria-label': label = 'Main', ...props }: NavProps) {
  const wide = useMediaQuery('(min-width: 64rem)')
  const medium = useMediaQuery('(min-width: 48rem)')
  const form: Form = wide ? 'side' : medium ? 'rail' : 'bar'

  // Pela marca, e não pela função: a atualização a quente do Vite troca a função.
  const part = (child: ReactNode) =>
    isValidElement(child) && typeof child.type === 'function' && 'navPart' in child.type ? child.type.navPart : undefined
  const all = flattenChildren(children)
  const items = all.filter((child) => part(child) === 'item') as ReactElement<NavItemProps>[]
  const action = all.find((child) => part(child) === 'action')

  let content: ReactNode
  if (form === 'bar') {
    const room = BAR_SLOTS - (action ? 1 : 0)
    const overflows = items.length > room
    const shown: ReactNode[] = overflows ? items.slice(0, room - 1) : [...items]
    if (overflows) shown.push(<More key="more" items={items.slice(room - 1)} />)
    // A ação vai para o meio.
    if (action) shown.splice(Math.floor(shown.length / 2), 0, action)
    content = shown
  } else {
    content = [action, ...items]
  }

  return (
    <NavForm.Provider value={form}>
      <nav {...props} aria-label={label} className={`app-shell__nav app-shell__nav--${form} ${className}`.trim()}>
        {content}
      </nav>
    </NavForm.Provider>
  )
}

AppShell.Header = Header
AppShell.Search = HeaderSearch
AppShell.Nav = Nav
AppShell.NavItem = NavItem
AppShell.NavAction = NavAction
AppShell.Main = Main
