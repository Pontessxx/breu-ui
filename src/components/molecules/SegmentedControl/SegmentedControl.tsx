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
  /** Checked. Use it together with `onChange` on `SegmentedControl` to control it from outside. */
  selected?: boolean
  /** Checked on first render, when the control keeps its own choice. */
  defaultSelected?: boolean
}

type SegmentButtonProps = SelectionProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'type' | 'aria-pressed'> & {
    /** The segment's text: a noun or a short phrase. */
    children: string
    /** Icon before the text. Either every segment has an icon, or none does. */
    leadingVisual?: Visual
    /** A number next to the text, such as an item count. */
    count?: number | string
  }

/** A segment with text, and optionally an icon before it. */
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
    /** The name of the segment. Required: with no visible text, it is what screen readers read. It also becomes the hint. */
    'aria-label': string
  }

/** An icon-only segment. */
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
  /** Name of the group, read by screen readers. Required. */
  'aria-label': string
  /** Runs when a segment is chosen, with its index. */
  onChange?: (selectedIndex: number) => void
  /** Takes the width of the container, with segments of equal size. */
  fullWidth?: boolean
  /** `SegmentedControl.Button` and `SegmentedControl.IconButton`. */
  children: ReactNode
}

type Segment = ReactElement<SelectionProps>

/**
 * One choice among a few, applied right away: a period, a view format. The highlight slides to the option.
 * It is a list of buttons, not a `radiogroup`: the arrow keys do not change the choice, and the chosen one carries `aria-current`.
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
