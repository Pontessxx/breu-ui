import {
  createContext,
  isValidElement,
  useContext,
  useState,
  type ButtonHTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react'
import { useSlidingThumb } from '../../../hooks/useSlidingThumb.ts'
import type { Visual } from '../../atoms/Button/Button.tsx'
import { flattenChildren } from '../../../utils/children.ts'
import './SegmentedControl.scss'

type SegmentContextValue = { selected: boolean; select: () => void }

const SegmentContext = createContext<SegmentContextValue>({ selected: false, select: () => {} })

type SelectionProps = {
  /** Marcado. Use junto com `onChange` do `SegmentedControl` para controlar de fora. */
  selected?: boolean
  /** Marcado na primeira vez, quando o controle guarda a própria escolha. */
  defaultSelected?: boolean
}

type SegmentButtonProps = SelectionProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'type' | 'aria-pressed'> & {
    /** O texto do segmento: um substantivo ou uma frase curta. */
    children: string
    /** Ícone antes do texto. Todos os segmentos têm ícone, ou nenhum. */
    leadingVisual?: Visual
    /** Um número ao lado do texto, como a contagem de itens. */
    count?: number | string
  }

/** Um segmento com texto, e opcionalmente um ícone antes dele. */
function SegmentButton({ children, leadingVisual: Icon, count, selected: _selected, defaultSelected: _default, className = '', ...props }: SegmentButtonProps) {
  const { selected, select } = useContext(SegmentContext)
  return (
    <button
      type="button"
      className={`segmented-control__button ${className}`.trim()}
      aria-current={selected}
      {...props}
      onClick={(event) => {
        props.onClick?.(event)
        select()
      }}
    >
      {Icon && <Icon className="segmented-control__icon" aria-hidden="true" />}
      {children}
      {count !== undefined && <span className="segmented-control__count">{count}</span>}
    </button>
  )
}

type SegmentIconButtonProps = SelectionProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'type' | 'aria-label' | 'aria-pressed'> & {
    icon: Visual
    /** O nome do segmento. Obrigatório: sem texto visível, é o que leitores de tela leem. Vira também a dica. */
    'aria-label': string
  }

/** Um segmento só com ícone. */
function SegmentIconButton({ icon: Icon, 'aria-label': ariaLabel, selected: _selected, defaultSelected: _default, className = '', title, ...props }: SegmentIconButtonProps) {
  const { selected, select } = useContext(SegmentContext)
  return (
    <button
      type="button"
      className={`segmented-control__button segmented-control__button--icon ${className}`.trim()}
      aria-label={ariaLabel}
      aria-current={selected}
      title={title ?? ariaLabel}
      {...props}
      onClick={(event) => {
        props.onClick?.(event)
        select()
      }}
    >
      <Icon className="segmented-control__icon" aria-hidden="true" />
    </button>
  )
}

type SegmentedControlProps = {
  /** Nome do grupo, lido por leitores de tela. Obrigatório. */
  'aria-label': string
  /** Roda ao escolher um segmento, com o índice dele. */
  onChange?: (selectedIndex: number) => void
  /** Ocupa a largura do contêiner, com segmentos do mesmo tamanho. */
  fullWidth?: boolean
  /** `SegmentedControl.Button` e `SegmentedControl.IconButton`. */
  children: ReactNode
}

type Segment = ReactElement<SelectionProps>

/**
 * Escolha de uma opção entre poucas, aplicada na hora: período, formato de visualização. O destaque desliza até a opção.
 * É uma lista de botões, não um `radiogroup`: as setas não mudam a escolha, e a escolhida leva `aria-current`.
 */
export function SegmentedControl({ 'aria-label': ariaLabel, onChange, fullWidth = false, children }: SegmentedControlProps) {
  const segments = flattenChildren(children).filter((child): child is Segment => isValidElement(child))
  const controlled = segments.some((segment) => segment.props.selected !== undefined)
  const firstDefault = segments.findIndex((segment) => segment.props.defaultSelected)
  const [own, setOwn] = useState(Math.max(firstDefault, 0))
  const current = controlled ? segments.findIndex((segment) => segment.props.selected) : own
  const { ref, style, measured, ready } = useSlidingThumb<HTMLUListElement>('[aria-current="true"]', `${current}|${segments.length}`)

  return (
    <ul
      ref={ref}
      className={`segmented-control${fullWidth ? ' segmented-control--full' : ''}${measured ? ' segmented-control--thumb' : ''}${ready ? ' segmented-control--ready' : ''}`}
      style={style}
      aria-label={ariaLabel}
    >
      {segments.map((segment, index) => (
        <li key={segment.key ?? index} className="segmented-control__item">
          <SegmentContext.Provider
            value={{
              selected: current === index,
              select: () => {
                if (current === index) return
                setOwn(index)
                onChange?.(index)
              },
            }}
          >
            {segment}
          </SegmentContext.Provider>
        </li>
      ))}
    </ul>
  )
}

SegmentedControl.Button = SegmentButton
SegmentedControl.IconButton = SegmentIconButton
