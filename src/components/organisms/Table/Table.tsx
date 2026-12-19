import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode, type TableHTMLAttributes, type TdHTMLAttributes, type ThHTMLAttributes } from 'react'
import { Button } from '../../atoms/Button/Button.tsx'
import { Checkbox } from '../../atoms/Checkbox/Checkbox.tsx'
import { SkeletonText } from '../../atoms/SkeletonText/SkeletonText.tsx'
import './Table.scss'

export type TableSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type SortDirection = 'ascending' | 'descending' | 'none'
type Align = 'start' | 'end'

type TableProps = TableHTMLAttributes<HTMLTableElement> & {
  /** The height of the rows: 1.5, 2, 2.5 (default, the DS one), 3 and 4rem. */
  size?: TableSize
  /**
   * In little space (less than 40rem of width), each row becomes a card, with the column title above each value.
   * As in the DS, data does not scroll sideways. With `false`, the table scrolls.
   */
  responsive?: boolean
}

/**
 * A data table. It needs a name: `aria-label` or `aria-labelledby`. When it does not fit the width, it scrolls
 * sideways, and the area becomes focusable so it can be scrolled with the keyboard.
 */
export function Table({ size = 'md', responsive = true, className = '', ...props }: TableProps) {
  const scroll = useRef<HTMLDivElement>(null)
  const table = useRef<HTMLTableElement>(null)
  const [overflowing, setOverflowing] = useState(false)

  // O título de cada coluna vai para as células dela: é o que o card mostra em cima do valor.
  useEffect(() => {
    const node = table.current
    if (!node) return
    const label = () => {
      const titles = [...(node.tHead?.rows[node.tHead.rows.length - 1]?.cells ?? [])].map((cell) => cell.textContent?.trim() ?? '')
      for (const row of node.tBodies[0]?.rows ?? []) {
        ;[...row.cells].forEach((cell, index) => {
          if (cell.classList.contains('table__empty') || cell.classList.contains('table__select')) return
          cell.dataset.label = titles[index] ?? ''
        })
      }
    }
    label()
    const observer = new MutationObserver(label)
    observer.observe(node, { childList: true, subtree: true, characterData: true })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const node = scroll.current
    if (!node) return
    const measure = () => setOverflowing(node.scrollWidth > node.clientWidth + 1)
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    if (node.firstElementChild) observer.observe(node.firstElementChild)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={scroll}
      className={`table__scroll${responsive ? ' table__scroll--responsive' : ''}`}
      {...(overflowing && { tabIndex: 0, role: 'region', 'aria-label': props['aria-label'], 'aria-labelledby': props['aria-labelledby'] })}
    >
      <table role="table" {...props} ref={table} className={`table table--${size} ${className}`.trim()} />
    </div>
  )
}

/** The frame that holds the top bar, the table and the footer. */
function Container({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`table-container ${className}`.trim()} />
}

/** The top bar: search on one side, actions on the other. */
function Toolbar({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`table-container__toolbar ${className}`.trim()} />
}

type BatchActionsProps = {
  /** How many rows are selected. With zero, the bar is hidden. */
  count: number
  /** Called by the Cancel button. Clear the selection here. */
  onCancel: () => void
  /** The buttons that act on the selected rows. */
  children: ReactNode
}

/** The bulk actions bar. Put it in place of `Table.Toolbar` while there are selected rows. */
function BatchActions({ count, onCancel, children }: BatchActionsProps) {
  if (count === 0) return null
  return (
    <div className="table-container__toolbar table-container__toolbar--batch">
      <span role="status">{count === 1 ? '1 selected' : `${count} selected`}</span>
      <div className="table-container__actions">
        {children}
        <Button size="sm" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  )
}

/** The footer, usually with the `Pagination`. */
function Footer({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`table-container__footer ${className}`.trim()} />
}

/** The header of the table. It holds one `Table.Row` with a `Table.Header` for each column. */
function Head(props: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead role="rowgroup" {...props} />
}

/** The body of the table. Put one `Table.Row` here for each item of your data. */
function Body(props: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody role="rowgroup" {...props} />
}

type RowProps = HTMLAttributes<HTMLTableRowElement> & {
  /** Highlights the row and tells screen readers that it is selected. */
  selected?: boolean
}

/** One row. In the body, give it the `key` of the item: an id that does not change when the order does. */
function Row({ selected, className = '', ...props }: RowProps) {
  return <tr role="row" {...props} aria-selected={selected} className={`table__row${selected ? ' table__row--selected' : ''} ${className}`.trim()} />
}

type HeaderProps = Omit<ThHTMLAttributes<HTMLTableCellElement>, 'align'> & {
  /** `end` for numbers. */
  align?: Align
  /** With `onSort`, the title becomes a button. It tells how the column is sorted. */
  sortDirection?: SortDirection
  /** Called when another order is requested. The consumer sorts the rows. */
  onSort?: () => void
}

/** The title of a column. With no visible title, as in a column of buttons, name it with `aria-label`. */
function Header({ align = 'start', sortDirection = 'none', onSort, className = '', children, ...props }: HeaderProps) {
  const Icon = sortDirection === 'ascending' ? ArrowUp : sortDirection === 'descending' ? ArrowDown : ArrowUpDown
  return (
    <th scope="col" role="columnheader" {...props} aria-sort={onSort ? sortDirection : undefined} className={`table__header table__cell--${align} ${className}`.trim()}>
      {onSort ? (
        <button type="button" className="table__sort" onClick={onSort}>
          <span>{children}</span>
          <Icon className="table__sort-icon" aria-hidden="true" />
        </button>
      ) : (
        // Uma coluna sem título visível, como a dos botões: o nome entra como texto, só para leitores de tela.
        (children ?? (props['aria-label'] && <span className="table__hidden">{props['aria-label']}</span>))
      )}
    </th>
  )
}

type CellProps = Omit<TdHTMLAttributes<HTMLTableCellElement>, 'align'> & {
  /** `end` for numbers, which are aligned to the right. */
  align?: Align
  /** Text color. */
  tone?: 'default' | 'secondary' | 'muted'
  /** The cell that names the row, such as the company. It becomes a row header. */
  rowHeader?: boolean
}

/** One value of the row: text, a `Label`, a menu. Use as many cells as there are columns, in the same order. */
function Cell({ align = 'start', tone = 'default', rowHeader = false, className = '', ...props }: CellProps) {
  const Element = rowHeader ? 'th' : 'td'
  return <Element role={rowHeader ? 'rowheader' : 'cell'} {...(rowHeader && { scope: 'row' })} {...props} className={`table__cell table__cell--${align} table__cell--${tone} ${className}`.trim()} />
}

type SelectProps = {
  /** Whether the checkbox is checked. */
  checked: boolean
  /** Called with the new value. Update your list of selected rows here. */
  onChange: (checked: boolean) => void
  /** What the checkbox selects, such as "Select Rent". */
  'aria-label': string
}

type SelectHeaderProps = SelectProps & {
  /** Only some of the rows are selected. */
  indeterminate?: boolean
}

/** The "select all" checkbox, in the header. */
function SelectHeader({ checked, indeterminate = false, onChange, 'aria-label': label }: SelectHeaderProps) {
  return (
    <th scope="col" role="columnheader" className="table__header table__select">
      <Checkbox checked={checked} indeterminate={indeterminate} aria-label={label} onChange={(event) => onChange(event.target.checked)} />
    </th>
  )
}

/** The checkbox of one row. It is the first cell, under `Table.SelectHeader`. */
function SelectCell({ checked, onChange, 'aria-label': label }: SelectProps) {
  return (
    <td role="cell" className="table__cell table__select">
      <Checkbox checked={checked} aria-label={label} onChange={(event) => onChange(event.target.checked)} />
    </td>
  )
}

type LoadingProps = {
  /** How many columns the table has, counting the checkbox one. */
  columns: number
  /** How many placeholder rows to show. */
  rows?: number
}

/** Placeholder rows, while the data arrives. Put them in place of the rows and announce the loading with `aria-busy`. */
function Loading({ columns, rows = 5 }: LoadingProps) {
  return Array.from({ length: rows }, (_, row) => (
    <tr key={row} role="row" className="table__row table__row--static">
      {Array.from({ length: columns }, (_, column) => (
        <td key={column} role="cell" className="table__cell">
          <SkeletonText maxWidth="8rem" />
        </td>
      ))}
    </tr>
  ))
}

type EmptyProps = {
  /** How many columns the table has, counting the checkbox one. */
  columns: number
  /** What to show in place of the rows, usually a `Blankslate`. */
  children: ReactNode
}

/** A single row, from edge to edge, for the `Blankslate` when there is nothing. */
function Empty({ columns, children }: EmptyProps) {
  return (
    <tr role="row" className="table__row table__row--static">
      <td role="cell" className="table__empty" colSpan={columns}>
        {children}
      </td>
    </tr>
  )
}

Table.Container = Container
Table.Toolbar = Toolbar
Table.BatchActions = BatchActions
Table.Footer = Footer
Table.Head = Head
Table.Body = Body
Table.Row = Row
Table.Header = Header
Table.Cell = Cell
Table.SelectHeader = SelectHeader
Table.SelectCell = SelectCell
Table.Loading = Loading
Table.Empty = Empty
