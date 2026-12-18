/** Datas em horário local, sempre à meia-noite: o calendário trabalha com dias, não com instantes. */

export type DateRange = { start: Date | null; end: Date | null }

export const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())
export const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
export const startOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1)

/** Soma meses sem estourar o dia: 31 de janeiro mais um mês é 28 ou 29 de fevereiro. */
export function addMonths(date: Date, months: number) {
  const target = new Date(date.getFullYear(), date.getMonth() + months, 1)
  const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate()
  return new Date(target.getFullYear(), target.getMonth(), Math.min(date.getDate(), last))
}

export const isSameDay = (a: Date | null, b: Date | null) => !!a && !!b && a.getTime() === b.getTime()

/** Quantos dias o intervalo tem, contando o primeiro e o último. */
export const daysIn = (start: Date, end: Date) => Math.round((end.getTime() - start.getTime()) / 86_400_000) + 1

export type PresetName = 'today' | 'last7' | 'last30' | 'thisMonth' | 'lastMonth' | 'thisYear'

export const PRESETS: Record<PresetName, (today: Date) => [Date, Date]> = {
  today: (t) => [t, t],
  last7: (t) => [addDays(t, -6), t],
  last30: (t) => [addDays(t, -29), t],
  thisMonth: (t) => [new Date(t.getFullYear(), t.getMonth(), 1), new Date(t.getFullYear(), t.getMonth() + 1, 0)],
  lastMonth: (t) => [new Date(t.getFullYear(), t.getMonth() - 1, 1), new Date(t.getFullYear(), t.getMonth(), 0)],
  thisYear: (t) => [new Date(t.getFullYear(), 0, 1), new Date(t.getFullYear(), 11, 31)],
}

/** O texto do botão: "Dec 01 — Dec 31 2026". */
export function formatRange({ start, end }: DateRange, locale: string) {
  if (!start) return ''
  const day = new Intl.DateTimeFormat(locale, { month: 'short', day: '2-digit' })
  const finish = end ?? start
  if (isSameDay(start, finish)) return `${day.format(start)} ${start.getFullYear()}`
  const years = start.getFullYear() !== finish.getFullYear()
  return `${day.format(start)}${years ? ` ${start.getFullYear()}` : ''} — ${day.format(finish)} ${finish.getFullYear()}`
}
