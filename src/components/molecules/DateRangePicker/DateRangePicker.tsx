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
  /** Um nome pronto, ou uma função que recebe o dia de hoje e devolve o começo e o fim. */
  range: PresetRange
  /** O nome do atalho, como "This month". */
  children: string
}

/** Um atalho de período. Só dentro de `DateRangePicker`. */
function Preset(_props: PresetProps) {
  return null
}
Preset.pickerPart = 'preset'

const resolve = (range: PresetRange, today: Date) => (typeof range === 'function' ? range(today) : PRESETS[range](today))

type DateRangePickerProps = {
  /** `DateRangePicker.Preset`, quantos quiser. */
  children?: ReactNode
  /** O período escolhido. Quem usa guarda esse estado. */
  value: DateRange
  /** Chamado ao tocar em Apply. Cancelar e fechar não chamam. */
  onChange: (range: DateRange) => void
  /** O nome do seletor, para leitores de tela. */
  'aria-label': string
  /** O texto do botão quando não há período. */
  placeholder?: string
  /** O idioma dos meses e dos dias. */
  locale?: string
  /** O primeiro dia da semana: 0 domingo (padrão) ou 1 segunda. */
  weekStartsOn?: 0 | 1
  /** Dias fora desse limite não podem ser escolhidos. */
  minDate?: Date
  maxDate?: Date
  size?: 'sm' | 'md' | 'lg' | 'xl'
  disabled?: boolean
  /** Já abre. Para a documentação. */
  defaultOpen?: boolean
}

/**
 * Escolhe um período. Abre um calendário com atalhos ao lado: sob o botão nas telas largas, e como uma folha que sobe
 * de baixo no celular, onde os atalhos somem. A escolha só vale ao tocar em Apply.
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
            aria-label={`${label}${text ? `: ${text}` : ''}`}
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

/** O que há dentro: atalhos, calendário e rodapé. Guarda um rascunho, que só vale ao aplicar. */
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
