import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { DocsExample } from '../../../components/molecules/DocsExample/DocsExample.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { SegmentedControl } from '../../../components/molecules/SegmentedControl/SegmentedControl.tsx'
import { ShowcaseItem } from '../../../components/molecules/ShowcaseItem/ShowcaseItem.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'
import './DatesNumbersCurrencyPage.scss'

const c = (text: string) => <Code size="md">{text}</Code>

const LOCALES = ['en-US', 'pt-BR'] as const

// Datas fixas: o exemplo não pode depender do dia em que a página abre.
const SAMPLE_DATE = new Date(Date.UTC(2026, 11, 18, 15, 30))
const AMOUNTS = [2400, -120, 9000, -650.5]

/** Os mesmos valores em cada região: o formato muda, o dado não. */
function FormatDemo() {
  const [index, setIndex] = useState(0)
  const locale = LOCALES[index]
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'BRL' })
  const rows = [
    ['Currency', money.format(1234567.89)],
    ['Negative', money.format(-120)],
    ['Number', new Intl.NumberFormat(locale).format(1234567.89)],
    ['Percent', new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 }).format(0.1275)],
    ['Compact', new Intl.NumberFormat(locale, { notation: 'compact' }).format(1234567)],
    ['Short date', new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }).format(SAMPLE_DATE)],
    ['Long date', new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(SAMPLE_DATE)],
    ['Date and time', new Intl.DateTimeFormat(locale, { dateStyle: 'short', timeStyle: 'short', timeZone: 'UTC' }).format(SAMPLE_DATE)],
    ['Relative', new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(-2, 'day')],
  ]
  return (
    <div style={{ display: 'grid', gap: '0.75rem', width: '100%' }}>
      <div>
        <SegmentedControl aria-label="Region" onChange={setIndex}>
          <SegmentedControl.Button selected={index === 0}>en-US</SegmentedControl.Button>
          <SegmentedControl.Button selected={index === 1}>pt-BR</SegmentedControl.Button>
        </SegmentedControl>
      </div>
      <DocsTable columns={['Kind', `Shown in ${locale}`]} rows={rows} />
    </div>
  )
}

export function DatesNumbersCurrencyPage() {
  const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'BRL' })
  return (
    <DocsPage title="Dates, numbers and currency" description="How to show amounts and dates so they are read right, compared fast and never misunderstood">
      <p>
        Numbers and dates are data people act on. A wrong separator, a missing sign or an ambiguous date is not a style
        problem: it changes what someone does with their money or their calendar. Store the raw value, and format it for the
        person who reads it.
      </p>

      <DocsSection id="format-for-the-reader" title="Format for the reader">
        <p>
          Use the {c('Intl')} formatters of the browser, with the region of the person. Do not build strings by hand. The
          value is the same, and the format follows the region, with the right separators, order and symbol.
        </p>
        <DocsExample>
          <FormatDemo />
        </DocsExample>
        <ul>
          <li>The <b>currency</b> comes from the account or the record, not from the region. A reader in the US can see a BRL account.</li>
          <li>Never save a formatted value. Save the number and the ISO date, and format when you show.</li>
        </ul>
      </DocsSection>

      <DocsSection id="currency" title="Currency">
        <ul>
          <li>Show the symbol or the code with every amount, and keep one style per screen.</li>
          <li>Use the same number of decimals in a column. Two for money, unless the product only deals with whole units.</li>
          <li>Show a negative amount with a minus sign, in front of the symbol or as the region writes it. Do not rely on red alone.</li>
          <li>Align amounts to the end of the cell, with tabular numerals, so the digits line up by place value.</li>
          <li>Large totals in a card can be compact (R$1.2M). A table keeps the full value.</li>
        </ul>
        <DocsExample layout="row">
          <ShowcaseItem title="Do" tone="do" caption="Aligned to the end, tabular numerals, same decimals.">
            <ul className="dnc-page__amounts dnc-page__amounts--end">
              {AMOUNTS.map((value) => (
                <li key={value}>{money.format(value)}</li>
              ))}
            </ul>
          </ShowcaseItem>
          <ShowcaseItem title="Don’t" tone="dont" caption="Aligned to the start, with numerals of different widths.">
            <ul className="dnc-page__amounts dnc-page__amounts--proportional">
              {AMOUNTS.map((value) => (
                <li key={value}>{money.format(value)}</li>
              ))}
            </ul>
          </ShowcaseItem>
        </DocsExample>
      </DocsSection>

      <DocsSection id="numbers" title="Numbers">
        <ul>
          <li>Group the thousands, and use the decimal mark of the region.</li>
          <li>Keep the precision the reader needs. A percent with one decimal is enough for most reports.</li>
          <li>Say the unit: “12 transactions”, “3 GB”. A bare number makes people guess.</li>
          <li>Zero and “no value” are different. Show 0 for zero, and an em dash (—) or a word for a value that does not exist.</li>
        </ul>
      </DocsSection>

      <DocsSection id="dates" title="Dates and times">
        <DocsTable
          columns={['Where', 'Show', 'Example']}
          rows={[
            ['A record, a table, a statement', 'The absolute date', 'Dec 18, 2026'],
            ['An activity feed, a recent event', 'A relative time, with the absolute one in the title', '2 days ago'],
            ['A deadline', 'The date, and how close it is when it is near', 'Due Dec 20 (in 2 days)'],
            ['A period', 'Both ends, with the shared parts written once', 'Dec 1 – 18, 2026'],
          ]}
        />
        <ul>
          <li>Never use only digits like 03/04/2026: it reads as March or April depending on the region. Write the month as a word.</li>
          <li>Leave out the year when it is the current one, and show it when it is not.</li>
          <li>Store dates in UTC and show them in the time zone of the reader. Say the zone when it matters, like a meeting.</li>
          <li>A date with no time is a day, not a moment. Do not convert it across zones.</li>
          <li>To choose a period, use the <Link inline to="/components/daterangepicker">DateRangePicker</Link>. See the Forms pattern.</li>
        </ul>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>Wrap a date in a {c('time')} element with a machine-readable {c('datetime')}, so tools can read it.</li>
          <li>Set the {c('lang')} of the page, so a screen reader pronounces the numbers and dates with the right rules.</li>
          <li>Say “negative” or use the minus sign, not only a color, so a loss is not read as a gain.</li>
          <li>A relative time that updates should not be announced every minute.</li>
        </ul>
      </DocsSection>

      <DocsSection id="components-used" title="Components used">
        <ul>
          <li><Link inline to="/components/table">Table</Link>, for aligned columns of amounts. See <Link inline to="/patterns/tables-and-lists">Tables and lists</Link>.</li>
          <li><Link inline to="/components/statcard">StatCard</Link>, for a single figure with its context.</li>
          <li><Link inline to="/components/daterangepicker">DateRangePicker</Link>, to choose a period.</li>
        </ul>
      </DocsSection>
    </DocsPage>
  )
}
