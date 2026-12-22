import { Check } from 'lucide-react'
import { createContext, useContext, useId, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode, type Ref } from 'react'
import { ActionListContext, type SelectEvent } from './ActionListContext.ts'
import './ActionList.scss'

type ActionListProps = Omit<HTMLAttributes<HTMLUListElement>, 'role'> & {
  /** `menu` when the list is inside an ActionMenu. It sets the roles of the items. */
  role?: 'menu' | 'listbox'
  /** `single`: one item checked at a time, `multiple`: several. Mark the chosen one with `selected` on the item. */
  selectionVariant?: 'single' | 'multiple'
  /** A line between items. Works well with `ActionList.Description variant="block"`. */
  showDividers?: boolean
  /** The `ActionList.Item`, `ActionList.Group` and `ActionList.Divider` elements. */
  children: ReactNode
}

/** A list of actions. The items are `ActionList.Item`, grouped by `ActionList.Group` and separated by `ActionList.Divider`. */
export function ActionList({ role, selectionVariant, showDividers = false, children, className = '', ...props }: ActionListProps) {
  const parent = useContext(ActionListContext)
  const value = { ...parent, role: role ?? parent.role, selectionVariant: selectionVariant ?? parent.selectionVariant }
  return (
    <ActionListContext.Provider value={value}>
      <ul
        role={value.role}
        className={`action-list${showDividers ? ' action-list--dividers' : ''} ${className}`.trim()}
        {...props}
      >
        {children}
      </ul>
    </ActionListContext.Provider>
  )
}

type ItemProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'onSelect' | 'disabled' | 'role'> & {
  ref?: Ref<HTMLButtonElement>
  /** The item's text, plus `ActionList.LeadingVisual`, `Description` and `TrailingVisual`, if any. */
  children: ReactNode
  /** `danger`: an action that destroys data. The item turns red. */
  variant?: 'default' | 'danger'
  /** Checked. Only applies in a list with `selectionVariant`. */
  selected?: boolean
  /** Dimmed and with no effect, but still focusable. */
  disabled?: boolean
  /** Explains why the item is inactive, such as "Unavailable due to an outage". The item stays focusable. */
  inactiveText?: string
  /** Runs when the item is chosen, with the mouse or the keyboard. `event.preventDefault()` keeps the menu open. */
  onSelect?: (event: SelectEvent) => void
}

function Item({
  children,
  variant = 'default',
  selected = false,
  disabled = false,
  inactiveText,
  onSelect,
  className = '',
  onClick,
  ...props
}: ItemProps) {
  const { role, selectionVariant, onItemSelect } = useContext(ActionListContext)
  const noteId = useId()
  const inactive = Boolean(inactiveText)
  const blocked = disabled || inactive
  const opensMenu = props['aria-haspopup'] !== undefined
  const selectable = selectionVariant !== undefined

  const itemRole =
    role === 'menu'
      ? selectionVariant === 'single'
        ? 'menuitemradio'
        : selectionVariant === 'multiple'
          ? 'menuitemcheckbox'
          : 'menuitem'
      : role === 'listbox'
        ? 'option'
        : undefined

  return (
    <li role={role === 'menu' ? 'none' : undefined}>
      <button
        type="button"
        {...props}
        role={itemRole}
        tabIndex={role === 'menu' ? -1 : props.tabIndex}
        aria-checked={selectable && role === 'menu' ? selected : undefined}
        aria-selected={selectable && role === 'listbox' ? selected : undefined}
        aria-disabled={blocked || undefined}
        aria-describedby={inactive ? noteId : props['aria-describedby']}
        className={`action-list__item${variant === 'danger' ? ' action-list__item--danger' : ''}${blocked ? ' action-list__item--blocked' : ''} ${className}`.trim()}
        onClick={(event) => {
          onClick?.(event)
          // O item que abre um submenu não escolhe nada: quem o abre é o próprio submenu.
          if (blocked || opensMenu) return
          onSelect?.(event)
          onItemSelect?.(event, selectionVariant === 'multiple')
        }}
      >
        {children}
        {inactive && (
          <span id={noteId} className="action-list__inactive">
            {inactiveText}
          </span>
        )}
        {selectable && <Check className="action-list__check" aria-hidden="true" />}
      </button>
    </li>
  )
}

/** An icon before the item's text. Decorative. */
function LeadingVisual({ children }: { children: ReactNode }) {
  return (
    <span className="action-list__leading" aria-hidden="true">
      {children}
    </span>
  )
}

/** An icon or shortcut after the text, at the end of the row. */
function TrailingVisual({ children }: { children: ReactNode }) {
  return (
    <span className="action-list__trailing" aria-hidden="true">
      {children}
    </span>
  )
}

/** A short explanation. `inline` sits next to the text, `block` on a line below. */
function Description({ children, variant = 'inline' }: { children: ReactNode; variant?: 'inline' | 'block' }) {
  return <span className={`action-list__description action-list__description--${variant}`}>{children}</span>
}

const GroupContext = createContext<string | undefined>(undefined)

/**
 * A set of items with a title. In a menu or a listbox it is a `group` named by its heading. In a plain list it is a nested
 * list named by the heading: the roles `none` and `group` only make sense inside a menu.
 */
function Group({ children }: { children: ReactNode }) {
  const { role } = useContext(ActionListContext)
  const id = useId()
  const managed = role !== undefined
  return (
    <li role={managed ? 'none' : undefined} className="action-list__group">
      <GroupContext.Provider value={id}>
        <ul role={managed ? 'group' : undefined} aria-labelledby={id} className="action-list__group-list">
          {children}
        </ul>
      </GroupContext.Provider>
    </li>
  )
}

/** The title of an `ActionList.Group`. */
function GroupHeading({ children }: { children: ReactNode }) {
  const id = useContext(GroupContext)
  const { role } = useContext(ActionListContext)
  return (
    <li role={role !== undefined ? 'presentation' : undefined} id={id} className="action-list__heading">
      {children}
    </li>
  )
}

/** A line between two groups of items. */
function Divider() {
  const { role } = useContext(ActionListContext)
  // Só o menu aceita um separador entre os itens. Nas outras listas, a linha é decorativa e fica fora da leitura.
  return <li {...(role === 'menu' ? { role: 'separator' } : { 'aria-hidden': true })} className="action-list__divider" />
}

ActionList.Item = Item
ActionList.LeadingVisual = LeadingVisual
ActionList.TrailingVisual = TrailingVisual
ActionList.Description = Description
ActionList.Group = Group
ActionList.GroupHeading = GroupHeading
ActionList.Divider = Divider
