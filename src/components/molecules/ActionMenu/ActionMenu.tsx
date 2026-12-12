import { ChevronDown } from 'lucide-react'
import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
  type RefObject,
} from 'react'
import { useClickOutside } from '../../../hooks/useClickOutside.ts'
import { Button, type ButtonProps } from '../../atoms/Button/Button.tsx'
import { ActionList } from '../ActionList/ActionList.tsx'
import { ActionListContext } from '../ActionList/ActionListContext.ts'
import './ActionMenu.scss'

type MenuContextValue = {
  open: boolean
  setOpen: (open: boolean) => void
  /** Qual item recebe o foco quando o menu abre. */
  initial: 'first' | 'last'
  openMenu: (initial: 'first' | 'last') => void
  /** Fecha este menu e os que o contêm. */
  closeAll: (returnFocus: boolean) => void
  /** É um submenu: abre ao lado do item que o contém. */
  isSub: boolean
  triggerRef: RefObject<HTMLElement | null>
  registerTrigger: (element: HTMLElement | null) => void
  triggerId: string
  listId: string
}

/** Entrega o elemento a uma ref, seja função ou objeto. */
const assignRef = <T,>(ref: Ref<T> | undefined, value: T | null) => {
  if (typeof ref === 'function') ref(value)
  else if (ref) (ref as { current: T | null }).current = value
}

const MenuContext = createContext<MenuContextValue | null>(null)

const useMenu = () => {
  const context = useContext(MenuContext)
  if (!context) throw new Error('ActionMenu.Button, Anchor e Overlay precisam estar dentro de um ActionMenu.')
  return context
}

type ActionMenuProps = {
  /** `ActionMenu.Button` (ou `ActionMenu.Anchor`) e `ActionMenu.Overlay`. */
  children: ReactNode
  /** Controla o menu de fora. Use junto com `onOpenChange`. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

/**
 * Um botão que abre uma lista de ações. Segue o padrão "botão de menu":
 * ao abrir, o foco vai para o primeiro item; Esc fecha e devolve o foco ao botão.
 * Compõe-se com `ActionMenu.Button` e `ActionMenu.Overlay`, e os itens são os do `ActionList`.
 * Dentro de um menu, outro `ActionMenu` vira um submenu.
 */
export function ActionMenu({ children, open: openProp, onOpenChange }: ActionMenuProps) {
  const uid = useId()
  const parent = useContext(MenuContext)
  const root = useRef<HTMLSpanElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const [openState, setOpenState] = useState(false)
  const [initial, setInitial] = useState<'first' | 'last'>('first')
  const open = openProp ?? openState

  const setOpen = (next: boolean) => {
    if (openProp === undefined) setOpenState(next)
    onOpenChange?.(next)
  }

  useClickOutside(root, open, () => setOpen(false))

  const closeAll = (returnFocus: boolean) => {
    setOpen(false)
    if (parent) parent.closeAll(returnFocus)
    else if (returnFocus) triggerRef.current?.focus()
  }

  const value: MenuContextValue = {
    open,
    setOpen,
    initial,
    openMenu: (which) => {
      setInitial(which)
      setOpen(true)
    },
    closeAll,
    isSub: parent !== null,
    triggerRef,
    registerTrigger: (element) => {
      triggerRef.current = element
    },
    triggerId: `${uid}-trigger`,
    listId: `${uid}-list`,
  }

  return (
    <MenuContext.Provider value={value}>
      <span
        ref={root}
        className={`action-menu${open ? ' action-menu--open' : ''}${parent ? ' action-menu--sub' : ''}`}
      >
        {children}
      </span>
    </MenuContext.Provider>
  )
}

type AnchorProps = { children: ReactElement<Record<string, unknown>> }

/** Liga um único elemento (um botão, ou um `ActionList.Item` para um submenu) ao menu: nome, estado aberto e teclado. */
function Anchor({ children }: AnchorProps) {
  const { open, setOpen, openMenu, registerTrigger, triggerId, listId, isSub } = useMenu()
  const child = Children.only(children)
  if (!isValidElement(child)) return null
  const own = child.props as {
    ref?: Ref<HTMLElement>
    onClick?: (event: MouseEvent) => void
    onKeyDown?: (event: KeyboardEvent) => void
    id?: string
  }

  return cloneElement(child, {
    id: own.id ?? triggerId,
    'aria-haspopup': 'menu',
    'aria-expanded': open,
    'aria-controls': listId,
    ref: (element: HTMLElement | null) => {
      registerTrigger(element)
      assignRef(own.ref, element)
    },
    onClick: (event: MouseEvent) => {
      own.onClick?.(event)
      if (open) setOpen(false)
      else openMenu('first')
    },
    onKeyDown: (event: KeyboardEvent) => {
      own.onKeyDown?.(event)
      // Num submenu, ↑ e ↓ andam no menu de fora; ele abre com → .
      const opens = isSub ? { ArrowRight: 'first' as const } : { ArrowDown: 'first' as const, ArrowUp: 'last' as const }
      const which = opens[event.key as keyof typeof opens]
      if (which) {
        event.preventDefault()
        event.stopPropagation()
        openMenu(which)
      }
    },
  })
}

/** O botão que abre o menu, com a seta. Aceita as props de um `Button`. */
function MenuButton({ children, className = '', ...props }: ButtonProps) {
  return (
    <Anchor>
      <Button trailingVisual={ChevronDown} className={`action-menu__button ${className}`.trim()} {...props}>
        {children}
      </Button>
    </Anchor>
  )
}

type OverlayProps = {
  /** Itens soltos, ou um `ActionList` (por exemplo, com `selectionVariant`). */
  children: ReactNode
  /** De que lado do botão a lista se alinha. */
  align?: 'start' | 'end'
  /** Dá nome à lista, quando o botão não basta. */
  'aria-label'?: string
}

const ITEMS = '[role^="menuitem"]:not([hidden])'

/** A lista que aparece sob o botão, ou ao lado do item, num submenu. */
function Overlay({ children, align = 'start', 'aria-label': ariaLabel }: OverlayProps) {
  const { open, setOpen, initial, triggerRef, triggerId, listId, closeAll, isSub } = useMenu()
  const list = useRef<HTMLDivElement>(null)
  const [place, setPlace] = useState<CSSProperties>()

  // Só os itens desta lista: os de um submenu aberto dentro dela são dele.
  const items = () => {
    const own = list.current?.querySelector('[role="menu"]')
    return [...(list.current?.querySelectorAll<HTMLElement>(ITEMS) ?? [])].filter((item) => item.closest('[role="menu"]') === own)
  }

  // O submenu é `fixed`, para não ser cortado pela rolagem do menu de fora. A posição é medida do item que o abre.
  useLayoutEffect(() => {
    if (!isSub || !open) return
    const rect = triggerRef.current?.getBoundingClientRect()
    const width = list.current?.offsetWidth ?? 0
    if (!rect) return
    const fitsRight = rect.right + width <= window.innerWidth
    setPlace({ top: rect.top, ...(fitsRight ? { left: rect.right } : { right: window.innerWidth - rect.left }) })
  }, [isSub, open, triggerRef])

  // Ao abrir, o foco vai para o primeiro (ou o último) item.
  useEffect(() => {
    if (!open) return
    const all = items()
    all[initial === 'last' ? all.length - 1 : 0]?.focus()
  }, [open, initial])

  const onKeyDown = (event: KeyboardEvent) => {
    const all = items()
    const index = all.indexOf(document.activeElement as HTMLElement)
    const handled = () => {
      event.preventDefault()
      event.stopPropagation()
    }
    const go = (target: number) => {
      handled()
      all[(target + all.length) % all.length]?.focus()
    }
    switch (event.key) {
      case 'ArrowDown':
        go(index + 1)
        break
      case 'ArrowUp':
        go(index - 1)
        break
      case 'Home':
        go(0)
        break
      case 'End':
        go(-1)
        break
      case 'ArrowLeft':
        if (isSub) {
          handled()
          setOpen(false)
          triggerRef.current?.focus()
        }
        break
      case 'Escape':
        handled()
        setOpen(false)
        triggerRef.current?.focus()
        break
      case 'Tab':
        closeAll(false)
        break
      default:
        // Mnemônico: a primeira letra leva ao próximo item que começa com ela.
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
          const letter = event.key.toLowerCase()
          const ordered = [...all.slice(index + 1), ...all.slice(0, index + 1)]
          ordered.find((item) => item.textContent?.trim().toLowerCase().startsWith(letter))?.focus()
        }
    }
  }

  const hasList = Children.toArray(children).some((child) => isValidElement(child) && child.type === ActionList)

  return (
    <div
      ref={list}
      id={listId}
      className={`action-menu__overlay action-menu__overlay--${align}${isSub ? ' action-menu__overlay--sub' : ''}`}
      style={isSub ? place : undefined}
      hidden={!open}
      onKeyDown={onKeyDown}
    >
      <ActionListContext.Provider
        value={{
          role: 'menu',
          onItemSelect: (event, keepOpen) => {
            if (!event.defaultPrevented && !keepOpen) closeAll(true)
          },
        }}
      >
        {hasList ? (
          children
        ) : (
          <ActionList role="menu" aria-labelledby={ariaLabel ? undefined : triggerId} aria-label={ariaLabel}>
            {children}
          </ActionList>
        )}
      </ActionListContext.Provider>
    </div>
  )
}

ActionMenu.Button = MenuButton
ActionMenu.Anchor = Anchor
ActionMenu.Overlay = Overlay
