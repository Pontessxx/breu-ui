import { EllipsisVertical } from 'lucide-react'
import {
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react'
import { Button, type ButtonProps, type Visual } from '../../atoms/Button/Button.tsx'
import { IconButton, type IconButtonProps } from '../../atoms/IconButton/IconButton.tsx'
import { ActionList } from '../ActionList/ActionList.tsx'
import { ActionMenu } from '../ActionMenu/ActionMenu.tsx'
import { flattenChildren } from '../../../utils/children.ts'
import { watchItemWidths } from '../../../utils/watchItemWidths.ts'
import './ActionBar.scss'

type Size = 'sm' | 'md' | 'lg'

type BarContextValue = {
  size: Size
  /** The item that holds the Tab stop: the last one focused, or the first one visible. */
  stop: string
  setFocusId: (id: string) => void
}

const BarContext = createContext<BarContextValue>({ size: 'md', stop: '', setFocusId: () => {} })
const EntryContext = createContext('')

/** What each item needs to be focused as part of the toolbar. */
function useStop() {
  const { size, stop, setFocusId } = useContext(BarContext)
  const id = useContext(EntryContext)
  return {
    size,
    stopProps: {
      'data-action-bar-stop': true,
      tabIndex: id === stop ? 0 : -1,
      onFocus: () => setFocusId(id),
    },
  }
}

type BarIconButtonProps = Omit<IconButtonProps, 'variant' | 'size' | 'loading'>

/** An icon-only button. When disabled, it stays focusable with `aria-disabled`. */
function BarIconButton({ disabled, onClick, ...props }: BarIconButtonProps) {
  const { size, stopProps } = useStop()
  return (
    <IconButton
      {...props}
      variant="ghost"
      size={size}
      className="action-bar__button"
      aria-disabled={disabled || undefined}
      onClick={(event) => {
        if (!disabled) onClick?.(event)
      }}
      {...stopProps}
    />
  )
}

type BarButtonProps = Omit<ButtonProps, 'variant' | 'size' | 'block' | 'loading' | 'loadingAnnouncement'> & {
  variant?: 'secondary' | 'ghost' | 'danger'
}

/** A button with text. When disabled, it stays focusable with `aria-disabled`. */
function BarButton({ disabled, onClick, variant = 'secondary', ...props }: BarButtonProps) {
  const { size, stopProps } = useStop()
  return (
    <Button
      {...props}
      variant={variant}
      size={size}
      className="action-bar__button"
      aria-disabled={disabled || undefined}
      onClick={(event) => {
        if (!disabled) onClick?.(event)
      }}
      {...stopProps}
    />
  )
}

/** A line between two groups of buttons. Never at the start or the end of the bar. */
function Divider() {
  return <span className="action-bar__divider" role="separator" aria-orientation="vertical" />
}

type Entry = ReactElement<Record<string, unknown>>

const isType = (entry: Entry, type: unknown) => entry.type === type

type ActionBarProps = {
  /** Names the toolbar. Required. */
  'aria-label': string
  /** `ActionBar.IconButton`, `ActionBar.Button` and `ActionBar.Divider`. */
  children: ReactNode
  /** Height of the buttons, from the control scale. */
  size?: Size
}

/**
 * A row of action buttons, with optional dividers. The ones that do not fit move to a "…" menu.
 * It is a toolbar (`role="toolbar"`): one Tab stop, arrow keys to move between the buttons.
 */
export function ActionBar({ 'aria-label': ariaLabel, children, size = 'md' }: ActionBarProps) {
  const entries = flattenChildren(children).filter((child): child is Entry => isValidElement(child))
  const root = useRef<HTMLDivElement>(null)
  const more = useRef<HTMLSpanElement>(null)
  const widths = useRef<number[]>([])
  const [fit, setFit] = useState(Number.POSITIVE_INFINITY)
  const [focusId, setFocusId] = useState('0')
  const count = entries.length
  const visible = Math.min(fit, count)

  // Quantos itens cabem: soma as larguras medidas, deixando espaço para o botão "…".
  const measure = useCallback(() => {
    const element = root.current
    if (!element) return
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0
    const all = widths.current
    const total = all.reduce((sum, width, index) => sum + width + (index ? gap : 0), 0)
    if (total <= element.clientWidth) {
      setFit(Number.POSITIVE_INFINITY)
      return
    }
    let used = more.current?.offsetWidth ?? 0
    let fits = 0
    for (const width of all) {
      if (used + gap + width > element.clientWidth) break
      used += gap + width
      fits += 1
    }
    setFit(fits)
  }, [])

  useLayoutEffect(() => {
    const element = root.current
    if (!element) return
    // Um item escondido mede 0: guarda a última largura conhecida.
    const remember = () => {
      widths.current = [...element.querySelectorAll<HTMLElement>('[data-action-bar-entry]')].map(
        (node, index) => node.offsetWidth || widths.current[index] || 0,
      )
    }
    remember()
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    // Um item que cresce sem a barra mudar, como quando a fonte termina de carregar, pede medida nova.
    const again = () => {
      remember()
      measure()
    }
    const stopItems = watchItemWidths(element, '[data-action-bar-entry]', again)
    let active = true
    void document.fonts?.ready.then(() => {
      if (active) again()
    })
    return () => {
      active = false
      observer.disconnect()
      stopItems()
    }
  }, [count, size, measure])

  const overflowed = entries.slice(visible)
  const hasOverflow = overflowed.some((entry) => !isType(entry, Divider))

  const visibleIds = entries.flatMap((entry, index) => (index < visible && !isType(entry, Divider) ? [String(index)] : []))
  if (hasOverflow) visibleIds.push('more')
  const stop = visibleIds.includes(focusId) ? focusId : (visibleIds[0] ?? '')

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    // As teclas do menu aberto são do menu.
    if ((event.target as HTMLElement).closest('[role="menu"]')) return
    const moves: Record<string, (index: number, total: number) => number> = {
      ArrowRight: (index, total) => (index + 1) % total,
      ArrowLeft: (index, total) => (index - 1 + total) % total,
      Home: () => 0,
      End: (_, total) => total - 1,
    }
    const move = moves[event.key]
    if (!move) return
    const stops = [...(root.current?.querySelectorAll<HTMLElement>('[data-action-bar-stop]:not([inert] *)') ?? [])]
    const index = stops.indexOf(document.activeElement as HTMLElement)
    if (index < 0) return
    event.preventDefault()
    stops[move(index, stops.length)]?.focus()
  }

  // O menu repete, em texto, o que ficou de fora.
  const menuItems = overflowed.map((entry, index) => {
    if (isType(entry, Divider)) {
      const before = overflowed.slice(0, index).some((other) => !isType(other, Divider))
      const after = overflowed.slice(index + 1).some((other) => !isType(other, Divider))
      return before && after ? <ActionList.Divider key={entry.key} /> : null
    }
    const props = entry.props as {
      'aria-label'?: string
      children?: ReactNode
      icon?: Visual
      leadingVisual?: Visual
      disabled?: boolean
      onClick?: (event: MouseEvent<HTMLButtonElement>) => void
    }
    const Icon = props.icon ?? props.leadingVisual
    return (
      <ActionList.Item key={entry.key} disabled={props.disabled} onSelect={(event) => props.onClick?.(event as MouseEvent<HTMLButtonElement>)}>
        {Icon && (
          <ActionList.LeadingVisual>
            <Icon />
          </ActionList.LeadingVisual>
        )}
        {props['aria-label'] ?? props.children}
      </ActionList.Item>
    )
  })

  return (
    <BarContext.Provider value={{ size, stop, setFocusId }}>
      <div ref={root} role="toolbar" aria-label={ariaLabel} className={`action-bar action-bar--${size}`} onKeyDown={onKeyDown}>
        {entries.map((entry, index) => (
          <span key={entry.key} data-action-bar-entry className="action-bar__entry" hidden={index >= visible}>
            <EntryContext.Provider value={String(index)}>{entry}</EntryContext.Provider>
          </span>
        ))}

        <span ref={more} className={`action-bar__more${hasOverflow ? '' : ' action-bar__more--idle'}`} inert={!hasOverflow}>
          <EntryContext.Provider value="more">
            <ActionMenu>
              <MoreButton label={`More ${ariaLabel} items`} />
              <ActionMenu.Overlay align="end">{menuItems}</ActionMenu.Overlay>
            </ActionMenu>
          </EntryContext.Provider>
        </span>
      </div>
    </BarContext.Provider>
  )
}

/** The "…" button, which is also a stop in the toolbar. */
function MoreButton({ label }: { label: string }) {
  const { size, stopProps } = useStop()
  return (
    <ActionMenu.Anchor>
      <IconButton icon={EllipsisVertical} aria-label={label} variant="ghost" size={size} className="action-bar__button" {...stopProps} />
    </ActionMenu.Anchor>
  )
}

ActionBar.IconButton = BarIconButton
ActionBar.Button = BarButton
ActionBar.Divider = Divider
