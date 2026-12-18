import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DateRangePicker, type DateRange } from '../../../components/molecules/DateRangePicker/DateRangePicker.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const box = { minHeight: '3rem' } as const

const monthOf = (): DateRange => {
  const today = new Date()
  return { start: new Date(today.getFullYear(), today.getMonth(), 1), end: new Date(today.getFullYear(), today.getMonth() + 1, 0) }
}

type DemoProps = { past?: boolean; pt?: boolean; quarter?: boolean }

function Demo({ past = false, pt = false, quarter = false }: DemoProps) {
  const [period, setPeriod] = useState<DateRange>(() => (past || pt || quarter ? { start: null, end: null } : monthOf()))
  const [now] = useState(() => new Date())
  return (
    <DateRangePicker
      aria-label={pt ? 'Período' : 'Period'}
      value={period}
      onChange={setPeriod}
      maxDate={past ? now : undefined}
      locale={pt ? 'pt-BR' : 'en-US'}
      weekStartsOn={pt ? 1 : 0}
      placeholder={pt ? 'Escolha as datas' : undefined}
    >
      {pt ? (
        <DateRangePicker.Preset range="thisMonth">Este mês</DateRangePicker.Preset>
      ) : past ? (
        <DateRangePicker.Preset range="last30">Last 30 days</DateRangePicker.Preset>
      ) : (
        <>
          <DateRangePicker.Preset range="today">Today</DateRangePicker.Preset>
          <DateRangePicker.Preset range="last7">Last 7 days</DateRangePicker.Preset>
          <DateRangePicker.Preset range="thisMonth">This month</DateRangePicker.Preset>
        </>
      )}
      {quarter && (
        <DateRangePicker.Preset
          range={(today) => [
            new Date(today.getFullYear(), Math.floor(today.getMonth() / 3) * 3, 1),
            new Date(today.getFullYear(), Math.floor(today.getMonth() / 3) * 3 + 3, 0),
          ]}
        >
          This quarter
        </DateRangePicker.Preset>
      )}
    </DateRangePicker>
  )
}

export function DateRangePickerOverviewPage() {
  return (
    <ComponentPage
      name="DateRangePicker"
      slug="daterangepicker"
      description="DateRangePicker chooses a period, with a calendar and shortcuts for the common ones"
      status="Experimental"
      source="src/components/molecules/DateRangePicker"
      storybookId="molecules-daterangepicker"
    >
      <p>Use it to filter data by period, like a report or a list of transactions.</p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>Shortcuts on the side, the calendar in the middle. The choice only counts when you tap Apply.</p>
          <CodeExample imports={["import { useState } from 'react'", "import { DateRangePicker } from './components/molecules/DateRangePicker/DateRangePicker.tsx'"]} name="Period" code={`const [period, setPeriod] = useState<DateRange>({ start: null, end: null })

<DateRangePicker aria-label="Period" value={period} onChange={setPeriod}>
  <DateRangePicker.Preset range="today">Today</DateRangePicker.Preset>
  <DateRangePicker.Preset range="last7">Last 7 days</DateRangePicker.Preset>
  <DateRangePicker.Preset range="thisMonth">This month</DateRangePicker.Preset>
</DateRangePicker>`}>
            <div style={box}>
              <Demo />
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="limits" title="Limits">
          <p>{c('minDate')} and {c('maxDate')} turn the days outside them off. Here, only the past.</p>
          <CodeExample imports={["import { useState } from 'react'", "import { DateRangePicker } from './components/molecules/DateRangePicker/DateRangePicker.tsx'"]} name="PastOnly" code={`<DateRangePicker aria-label="Period" value={period} onChange={setPeriod} maxDate={new Date()}>
  <DateRangePicker.Preset range="last30">Last 30 days</DateRangePicker.Preset>
</DateRangePicker>`}>
            <div style={box}>
              <Demo past />
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="locale" title="Language and week">
          <p>{c('locale')} names the months and the days. {c('weekStartsOn')} is 0 for Sunday and 1 for Monday.</p>
          <CodeExample imports={["import { useState } from 'react'", "import { DateRangePicker } from './components/molecules/DateRangePicker/DateRangePicker.tsx'"]} name="Portuguese" code={`<DateRangePicker aria-label="Período" value={period} onChange={setPeriod} locale="pt-BR" weekStartsOn={1} placeholder="Escolha as datas">
  <DateRangePicker.Preset range="thisMonth">Este mês</DateRangePicker.Preset>
</DateRangePicker>`}>
            <div style={box}>
              <Demo pt />
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="custom" title="Your own shortcut">
          <p>{c('range')} also takes a function that receives today and returns the start and the end.</p>
          <CodeExample imports={["import { useState } from 'react'", "import { DateRangePicker } from './components/molecules/DateRangePicker/DateRangePicker.tsx'"]} name="Quarter" code={`<DateRangePicker.Preset
  range={(today) => [
    new Date(today.getFullYear(), Math.floor(today.getMonth() / 3) * 3, 1),
    new Date(today.getFullYear(), Math.floor(today.getMonth() / 3) * 3 + 3, 0),
  ]}
>
  This quarter
</DateRangePicker.Preset>`}>
            <div style={box}>
              <Demo quarter />
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c("value"), c("DateRange"), c("Required"), "{ start, end }, each a Date or null."],
            [c("onChange"), c("(range) => void"), c("Required"), "Called on Apply."],
            [c("aria-label"), c("string"), c("Required"), "The name of the picker."],
            [c("placeholder"), c("string"), c("Select dates"), "Text with no period."],
            [c("locale"), c("string"), c("en-US"), "Months and days."],
            [c("weekStartsOn"), c("0 | 1"), c("0"), "Sunday or Monday."],
            [c("minDate / maxDate"), c("Date"), c("–"), "Limits."],
            [c("size"), c("'sm' | 'md' | 'lg' | 'xl'"), c("md"), "The button."],
            [c("range"), c("PresetName | function"), c("Required"), "Preset. today, last7, last30, thisMonth, lastMonth or thisYear."],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
