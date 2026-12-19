import { Calendar, ChevronDown } from 'lucide-react'
import { isValidElement, useRef, useState, type ReactElement, type ReactNode } from 'react'
import { useMediaQuery } from '../../../hooks/useMediaQuery.ts'
import { flattenChildren } from '../../../utils/children.ts'
import { Button } from '../../atoms/Button/Button.tsx'
import { AnchoredOverlay } from '../AnchoredOverlay/AnchoredOverlay.tsx'
import { Dialog } from '../Dialog/Dialog.tsx'
import { DateRangeCalendar } from './DateRangeCalendar.tsx'
import { PRESETS, daysIn, formatRange, isSameDay, startOfDay, startOfMonth, type DateRange, type PresetName } from './dates.ts'
import './DateRangePicker.scss'

export type { DateRange, PresetName } from './dates.ts'

type PresetRange = PresetName | ((today: Date) => [Date, Date])

type PresetProps = {
  /** A ready-made name, or a function that receives today's date and returns the start and the end. */
  range: PresetRange
  /** The name of the shortcut, such as "This month". */
  children: string
}

/** A period shortcut. Only inside `DateRangePicker`. */
function Preset(_props: PresetProps) {
  return null
}
Preset.pickerPart = 'preset'

const resolve = (range: PresetRange, today: Date) => (typeof range === 'function' ? range(today) : PRESETS[range](today))

type DateRangePickerProps = {
  /** `DateRangePicker.Preset`, quantos quiser. */
  children?: ReactNode
  /** The chosen period. The consumer keeps this state. */
  value: DateRange
  /** Called when Apply is pressed. Canceling and closing do not call it. */
  onChange: (range: DateRange) => void
  /** The name of the picker, for screen readers. */
  'aria-label': string
  /** The button's text when there is no period. */
  placeholder?: string
  /** The language of the months and days. */
  locale?: string
  /** The first day of the week: 0 Sunday (default) or 1 Monday. */
  weekStartsOn?: 0 | 1
  /** Days outside this limit cannot be chosen. */
  minDate?: Date
  /** The last day that can be chosen. */
  maxDate?: Date
  /** Height of the button, from the control scale. */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** Turns the picker off. */
  disabled?: boolean
  /** Starts open. For the documentation. */
  defaultOpen?: boolean
}

/**
 * Picks a period. Opens a calendar with shortcuts alongside: under the button on wide screens, and as a sheet that slides up
 * from the bottom on phones, where the shortcuts are hidden. The choice only applies when Apply is pressed.
 */
export function DateRangePicker({
  children,
  value,
  onChange,
  'aria-label': label,
  placeholder = 'Select dates',
  locale = 'en-US',
  weekStartsOn = 0,
  minDate,
  maxDate,
  size = 'md',
  disabled = false,
  defaultOpen = false,
}: DateRangePickerProps) {
  const [open, setOpen] = useState(defaultOpen)
  const wide = useMediaQuery('(min-width: 48rem)')
  const trigger = useRef<HTMLElement | null>(null)
  const presets = flattenChildren(children).filter(
    (child): child is ReactElement<PresetProps> => isValidElement(child) && typeof child.type === 'function' && 'pickerPart' in child.type,
  )

  const panel = <Panel value={value} presets={presets} locale={locale} weekStartsOn={weekStartsOn} min={minDate} max={maxDate} aria-label={label} onCancel={() => setOpen(false)} onApply={(range) => { onChange(range); setOpen(false) }} />
  const text = formatRange(value, locale)

  return (
    <>
      <AnchoredOverlay
        open={open && wide}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        aria-label={label}
        renderAnchor={(anchor) => (
          <Button
            {...anchor}
            ref={(node) => {
              trigger.current = node
              anchor.ref(node)
            }}
            aria-expanded={open}
            // O nome inclui o texto visível: quem usa comando de voz fala o que vê.
            aria-label={`${label}: ${text || placeholder}`}
            variant="secondary"
            size={size}
            disabled={disabled}
            leadingVisual={Calendar}
            trailingVisual={ChevronDown}
            className="date-range__trigger"
          >
            <span className="date-range__value">{text || placeholder}</span>
          </Button>
        )}
      >
        {panel}
      </AnchoredOverlay>
      {open && !wide && (
        <Dialog position="bottom" aria-label={label} returnFocusRef={trigger} onClose={() => setOpen(false)}>
          {panel}
        </Dialog>
      )}
    </>
  )
}

type PanelProps = {
  value: DateRange
  presets: ReactElement<PresetProps>[]
  locale: string
  weekStartsOn: 0 | 1
  min?: Date
  max?: Date
  'aria-label': string
  onCancel: () => void
  onApply: (range: DateRange) => void
}

/** What goes inside: shortcuts, calendar and footer. Keeps a draft, which only counts once applied. */
function Panel({ value, presets, locale, weekStartsOn, min, max, onCancel, onApply }: PanelProps) {
  // Hoje vale pelo tempo em que o painel fica aberto.
  const [today] = useState(() => startOfDay(new Date()))
  const [draft, setDraft] = useState<DateRange>(value)
  const [view, setView] = useState(startOfMonth(value.start ?? today))
  const [focused, setFocused] = useState(value.start ?? today)

  const pick = (date: Date) => {
    setDraft(({ start, end }) => {
      if (!start || end) return { start: date, end: null }
      return date < start ? { start: date, end: start } : { start, end: date }
    })
  }
  const choose = (range: PresetRange) => {
    const [start, end] = resolve(range, today)
    setDraft({ start, end })
    setView(startOfMonth(end))
    setFocused(start)
  }
  const info = !draft.start ? 'Pick a start date' : draft.end ? `${formatRange(draft, locale)} · ${daysIn(draft.start, draft.end)} days` : `${formatRange(draft, locale)} · pick an end date`
  const fmt = new Intl.DateTimeFormat(locale, { month: 'short', day: '2-digit' })

  return (
    <div className="date-range">
      {presets.length > 0 && (
        <div className="date-range__presets" role="group" aria-label="Shortcuts">
          {presets.map((preset) => {
            const [start, end] = resolve(preset.props.range, today)
            const active = isSameDay(draft.start, start) && isSameDay(draft.end, end)
            return (
              <button
                key={preset.props.children}
                type="button"
                className={`date-range__preset${active ? ' date-range__preset--on' : ''}`}
                aria-pressed={active}
                title={`${fmt.format(start)} — ${fmt.format(end)}`}
                onClick={() => choose(preset.props.range)}
              >
                {preset.props.children}
              </button>
            )
          })}
        </div>
      )}
      <div className="date-range__body">
        <DateRangeCalendar
          view={view}
          onViewChange={setView}
          start={draft.start}
          end={draft.end}
          onPick={pick}
          focused={focused}
          onFocusedChange={setFocused}
          today={today}
          weekStartsOn={weekStartsOn}
          locale={locale}
          min={min}
          max={max}
        />
        <div className="date-range__foot">
          <span className="date-range__info" role="status">
            {info}
          </span>
          <div className="date-range__actions">
            <Button size="sm" variant="ghost" onClick={onCancel}>
              Cancel
            </Button>
            <Button size="sm" variant="primary" disabled={!draft.start} onClick={() => onApply({ start: draft.start, end: draft.end ?? draft.start })}>
              Apply
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

DateRangePicker.Preset = Preset
