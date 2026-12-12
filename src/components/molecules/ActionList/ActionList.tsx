import { Check } from 'lucide-react'
import { createContext, useContext, useId, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode, type Ref } from 'react'
import { ActionListContext, type SelectEvent } from './ActionListContext.ts'
import './ActionList.scss'

type ActionListProps = Omit<HTMLAttributes<HTMLUListElement>, 'role'> & {
  /** `menu` quando a lista está dentro de um ActionMenu. Define os papéis dos itens. */
  role?: 'menu' | 'listbox'
  /** `single`: um item marcado por vez, `multiple`: vários. Marque o escolhido com `selected` no item. */
  selectionVariant?: 'single' | 'multiple'
  /** Uma linha entre cada item. Combina com `ActionList.Description variant="block"`. */
  showDividers?: boolean
  children: ReactNode
}

/** Uma lista de ações. Os itens são `ActionList.Item`, agrupados por `ActionList.Group` e separados por `ActionList.Divider`. */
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
  /** O texto do item, mais `ActionList.LeadingVisual`, `Description` e `TrailingVisual`, se houver. */
  children: ReactNode
  /** `danger`: ação que destrói dados. O item fica vermelho. */
  variant?: 'default' | 'danger'
  /** Marcado. Só vale numa lista com `selectionVariant`. */
  selected?: boolean
  /** Dimmed e sem efeito, mas continua focável. */
  disabled?: boolean
  /** Explica por que o item está inativo, como "Unavailable due to an outage". O item fica focável. */
  inactiveText?: string
  /** Roda ao escolher o item, com o mouse ou o teclado. `event.preventDefault()` mantém o menu aberto. */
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

/** Um ícone antes do texto do item. É decorativo. */
function LeadingVisual({ children }: { children: ReactNode }) {
  return (
    <span className="action-list__leading" aria-hidden="true">
      {children}
    </span>
  )
}

/** Um ícone ou atalho depois do texto, no fim da linha. */
function TrailingVisual({ children }: { children: ReactNode }) {
  return (
    <span className="action-list__trailing" aria-hidden="true">
      {children}
    </span>
  )
}

/** Uma explicação curta. `inline` fica ao lado do texto, `block` numa linha abaixo. */
function Description({ children, variant = 'inline' }: { children: ReactNode; variant?: 'inline' | 'block' }) {
  return <span className={`action-list__description action-list__description--${variant}`}>{children}</span>
}

const GroupContext = createContext<string | undefined>(undefined)

/** Um conjunto de itens com um título. */
function Group({ children }: { children: ReactNode }) {
  const id = useId()
  return (
    <li role="none" className="action-list__group">
      <GroupContext.Provider value={id}>
        <ul role="group" aria-labelledby={id} className="action-list__group-list">
          {children}
        </ul>
      </GroupContext.Provider>
    </li>
  )
}

/** O título de um `ActionList.Group`. */
function GroupHeading({ children }: { children: ReactNode }) {
  const id = useContext(GroupContext)
  return (
    <li role="presentation" id={id} className="action-list__heading">
      {children}
    </li>
  )
}

/** Uma linha entre dois grupos de itens. */
function Divider() {
  return <li role="separator" className="action-list__divider" />
}

ActionList.Item = Item
ActionList.LeadingVisual = LeadingVisual
ActionList.TrailingVisual = TrailingVisual
ActionList.Description = Description
ActionList.Group = Group
ActionList.GroupHeading = GroupHeading
ActionList.Divider = Divider
