import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, type KeyboardEvent } from 'react'
import { IconButton } from '../../atoms/IconButton/IconButton.tsx'
import { addDays, addMonths, isSameDay, startOfDay, startOfMonth } from './dates.ts'

type Props = {
  /** The first day of the month shown. */
  view: Date
  onViewChange: (view: Date) => void
  start: Date | null
  end: Date | null
  onPick: (date: Date) => void
  /** The day that receives keyboard focus. */
  focused: Date
  onFocusedChange: (date: Date) => void
  today: Date
  weekStartsOn: 0 | 1
  locale: string
  min?: Date
  max?: Date
}

/** One month's calendar, as a 6-week grid. Keyboard as in the ARIA date picker pattern. */
export function DateRangeCalendar({ view, onViewChange, start, end, onPick, focused, onFocusedChange, today, weekStartsOn, locale, min, max }: Props) {
  const grid = useRef<HTMLTableElement>(null)
  const moveFocus = useRef(false)

  // Depois de o teclado mover o dia, o foco vai junto, mesmo que o mês tenha mudado.
  useEffect(() => {
    if (!moveFocus.current) return
    moveFocus.current = false
    grid.current?.querySelector<HTMLElement>('button[tabindex="0"]')?.focus()
  }, [focused])

  const title = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(view)
  const weekday = new Intl.DateTimeFormat(locale, { weekday: 'long' })
  const narrow = new Intl.DateTimeFormat(locale, { weekday: 'narrow' })
  const full = new Intl.DateTimeFormat(locale, { dateStyle: 'full' })

  // Um domingo qualquer, para dar nome aos dias da semana.
  const sunday = new Date(2023, 0, 1)
  const week = Array.from({ length: 7 }, (_, index) => addDays(sunday, (index + weekStartsOn) % 7))
  const offset = (view.getDay() - weekStartsOn + 7) % 7
  const days = Array.from({ length: 42 }, (_, index) => addDays(view, index - offset))

  const outOfBounds = (date: Date) => (!!min && date < min) || (!!max && date > max)

  // O dia que recebe o Tab. Se o dia em foco saiu de vista ou dos limites, passa a ser o primeiro que dá para escolher no
  // mês mostrado: sem isso, nenhum dia seria alcançado pelo teclado.
  const choosable = days.filter((date) => !outOfBounds(date))
  const stop = choosable.find((date) => isSameDay(date, focused)) ?? choosable.find((date) => date.getMonth() === view.getMonth()) ?? focused

  const go = (target: Date) => {
    // As teclas param no limite: um dia desligado não recebe foco.
    const date = min && target < min ? startOfDay(min) : max && target > max ? startOfDay(max) : target
    if (outOfBounds(date)) return
    moveFocus.current = true
    onFocusedChange(date)
    if (date.getMonth() !== view.getMonth() || date.getFullYear() !== view.getFullYear()) onViewChange(startOfMonth(date))
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const col = (stop.getDay() - weekStartsOn + 7) % 7
    const next: Record<string, Date> = {
      ArrowLeft: addDays(stop, -1),
      ArrowRight: addDays(stop, 1),
      ArrowUp: addDays(stop, -7),
      ArrowDown: addDays(stop, 7),
      Home: addDays(stop, -col),
      End: addDays(stop, 6 - col),
      PageUp: addMonths(stop, event.shiftKey ? -12 : -1),
      PageDown: addMonths(stop, event.shiftKey ? 12 : 1),
    }
    const target = next[event.key]
    if (!target) return
    event.preventDefault()
    go(startOfDay(target))
  }

  return (
    <div className="date-range__calendar">
      <div className="date-range__head">
        <IconButton icon={ChevronLeft} variant="ghost" size="sm" aria-label="Previous month" onClick={() => onViewChange(addMonths(view, -1))} />
        <span className="date-range__title" aria-live="polite">
          {title}
        </span>
        <IconButton icon={ChevronRight} variant="ghost" size="sm" aria-label="Next month" onClick={() => onViewChange(addMonths(view, 1))} />
      </div>
      <table ref={grid} role="grid" aria-label={title} className="date-range__grid" onKeyDown={onKeyDown}>
        <thead>
          <tr>
            {week.map((date) => (
              <th key={date.getDay()} scope="col" abbr={weekday.format(date)} className="date-range__weekday">
                {narrow.format(date)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 6 }, (_, row) => (
            <tr key={row}>
              {days.slice(row * 7, row * 7 + 7).map((date) => {
                const isStart = isSameDay(date, start)
                const isEnd = isSameDay(date, end)
                const inside = !!start && !!end && date > start && date < end
                const out = date.getMonth() !== view.getMonth()
                const disabled = outOfBounds(date)
                const classes = [
                  'date-range__day',
                  out && 'date-range__day--out',
                  isSameDay(date, today) && 'date-range__day--today',
                  (isStart || isEnd) && 'date-range__day--edge',
                  inside && 'date-range__day--inside',
                ]
                  .filter(Boolean)
                  .join(' ')
                return (
                  <td key={date.getTime()} role="gridcell" aria-selected={isStart || isEnd || inside}>
                    <button
                      type="button"
                      className={classes}
                      tabIndex={isSameDay(date, stop) ? 0 : -1}
                      disabled={disabled}
                      aria-current={isSameDay(date, today) ? 'date' : undefined}
                      aria-label={`${full.format(date)}${isStart ? ', start of the range' : ''}${isEnd && !isStart ? ', end of the range' : ''}`}
                      onClick={() => {
                        onFocusedChange(date)
                        onPick(date)
                        if (out) onViewChange(startOfMonth(date))
                      }}
                    >
                      {date.getDate()}
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
