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
  /** A altura das linhas: 1.5, 2, 2.5 (padrão, a do DS), 3 e 4rem. */
  size?: TableSize
  /**
   * Em pouco espaço (menos de 40rem de largura), cada linha vira um card, com o título da coluna em cima de cada valor.
   * Como no DS, dado não rola para o lado. Com `false`, a tabela rola.
   */
  responsive?: boolean
}

/**
 * Uma tabela de dados. Precisa de um nome: `aria-label` ou `aria-labelledby`. Quando não cabe na largura, rola para
 * o lado, e a área passa a receber o foco para rolar pelo teclado.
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

/** A moldura que junta a barra de cima, a tabela e o rodapé. */
function Container({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`table-container ${className}`.trim()} />
}

/** A barra de cima: busca de um lado, ações do outro. */
function Toolbar({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`table-container__toolbar ${className}`.trim()} />
}

type BatchActionsProps = {
  /** Quantas linhas estão marcadas. Com zero, a barra não aparece. */
  count: number
  onCancel: () => void
  /** Os botões que agem sobre as linhas marcadas. */
  children: ReactNode
}

/** A barra das ações em lote. Ponha no lugar da `Table.Toolbar` enquanto houver linhas marcadas. */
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

/** O rodapé, em geral com a `Pagination`. */
function Footer({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`table-container__footer ${className}`.trim()} />
}

function Head(props: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead role="rowgroup" {...props} />
}

function Body(props: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody role="rowgroup" {...props} />
}

function Row({ selected, className = '', ...props }: HTMLAttributes<HTMLTableRowElement> & { selected?: boolean }) {
  return <tr role="row" {...props} aria-selected={selected} className={`table__row${selected ? ' table__row--selected' : ''} ${className}`.trim()} />
}

type HeaderProps = Omit<ThHTMLAttributes<HTMLTableCellElement>, 'align'> & {
  /** `end` para números. */
  align?: Align
  /** Com `onSort`, o título vira um botão. Diz como a coluna está ordenada. */
  sortDirection?: SortDirection
  /** Chamado ao pedir outra ordem. Quem usa ordena as linhas. */
  onSort?: () => void
}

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
        children
      )}
    </th>
  )
}

type CellProps = Omit<TdHTMLAttributes<HTMLTableCellElement>, 'align'> & {
  /** `end` para números, que ficam alinhados pela direita. */
  align?: Align
  /** Cor do texto. */
  tone?: 'default' | 'secondary' | 'muted'
  /** A célula que dá nome à linha, como a empresa. Vira um cabeçalho de linha. */
  rowHeader?: boolean
}

function Cell({ align = 'start', tone = 'default', rowHeader = false, className = '', ...props }: CellProps) {
  const Element = rowHeader ? 'th' : 'td'
  return <Element role={rowHeader ? 'rowheader' : 'cell'} {...(rowHeader && { scope: 'row' })} {...props} className={`table__cell table__cell--${align} table__cell--${tone} ${className}`.trim()} />
}

type SelectProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  /** O que a caixa marca, como "Select Rent". */
  'aria-label': string
}

/** O "marcar todas", no cabeçalho. `indeterminate` quando só parte está marcada. */
function SelectHeader({ checked, indeterminate = false, onChange, 'aria-label': label }: SelectProps & { indeterminate?: boolean }) {
  return (
    <th scope="col" role="columnheader" className="table__header table__select">
      <Checkbox checked={checked} indeterminate={indeterminate} aria-label={label} onChange={(event) => onChange(event.target.checked)} />
    </th>
  )
}

function SelectCell({ checked, onChange, 'aria-label': label }: SelectProps) {
  return (
    <td role="cell" className="table__cell table__select">
      <Checkbox checked={checked} aria-label={label} onChange={(event) => onChange(event.target.checked)} />
    </td>
  )
}

/** Linhas de espera, enquanto os dados chegam. Ponha no lugar das linhas e avise o carregamento com `aria-busy`. */
function Loading({ columns, rows = 5 }: { columns: number; rows?: number }) {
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

/** Uma linha só, de ponta a ponta, para o `Blankslate` de quando não há nada. */
function Empty({ columns, children }: { columns: number; children: ReactNode }) {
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
