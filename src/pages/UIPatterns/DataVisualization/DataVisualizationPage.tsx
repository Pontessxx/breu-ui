import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { SampleChart } from '../../../components/molecules/SampleChart/SampleChart.tsx'
import { ContrastTable } from '../../../components/organisms/ContrastTable/ContrastTable.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { TokenTable } from '../../../components/organisms/TokenTable/TokenTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function DataVisualizationPage() {
  return (
    <DocsPage title="Data visualization" description="How charts are built in Breu, so complex data stays clear and readable in both modes">
      <p>
        Data visualizations turn complex data into something people can understand at a glance. They are common in
        dashboards and in pages of insights.
      </p>
      <p>
        Breu has no chart component. Each product builds its charts with its own library and the chart tokens described
        here, so they look the same everywhere. For a single figure with its context, use a{' '}
        <Link inline to="/components/statcard">StatCard</Link>. For the values behind a chart, use a{' '}
        <Link inline to="/patterns/tables-and-lists">table</Link>. When there is no data, show an{' '}
        <Link inline to="/patterns/empty-states">empty state</Link>.
      </p>

      <DocsSection id="chart-anatomy" title="Chart anatomy">
        <SampleChart />
        <DocsTable
          columns={['Part', 'Description', 'Required']}
          rows={[
            ['Header', 'A short title that says what the chart shows, with the main number when there is one.', 'Yes'],
            ['Subheader', 'Extra context, like the unit or the period. If there are no axis titles, it must describe the data.', 'No'],
            ['Range switch', 'A segmented control that changes the period, like 6M and 12M.', 'No'],
            ['Legend', 'Names each series. Needed when the chart has more than one. See Legend.', 'Sometimes'],
            ['Marks', 'The bars, lines and areas that carry the data. A line can have a soft area under it.', 'Yes'],
            ['Axis labels', 'The values and units along the axis, in the mono font.', 'Yes'],
            ['Graph lines', 'Light lines that help the eye read a mark against the axis.', 'Yes'],
            ['Axis', 'The line that bounds the chart. Breu uses a single axis.', 'Yes'],
            ['Point and crosshair', 'On a line chart, a dot on the line and a dashed line to the axis, under the pointer.', 'Line charts'],
            ['Tooltip', 'Shown on hover. It lists the values of the point, with the color of each series.', 'Yes'],
          ]}
        />
      </DocsSection>

      <DocsSection id="supported-charts" title="Charts we support">
        <ul>
          <li>Bar charts</li>
          <li>Line charts</li>
          <li>Area charts</li>
        </ul>
      </DocsSection>

      <DocsSection id="axes" title="Axes">
        <p>
          Use one axis only. Label it by default, so the chart reads on its own, without the title. A label can be left out
          when the content is obvious, like dates.
        </p>
        <p>
          Axis labels use the mono font, at {c('--font-size-sm')}, in {c('--color-text-muted')}. Graph lines use{' '}
          {c('--color-chart-grid')} and the axis uses {c('--color-chart-axis')}.
        </p>
        <TokenTable rows={[{ name: '--color-chart-grid' }, { name: '--color-chart-axis' }]} />
      </DocsSection>

      <DocsSection id="legend" title="Legend">
        <p>
          With one series, the header can name it, like "Balance over 2026", and the legend can be left out.
        </p>
        <p>
          With more than one series, a legend is required. The only exception is when each element is labeled directly:
          a name next to the line, or under each bar. Keep the series in a fixed order, and keep the same color for the
          same series in every chart of the product.
        </p>
      </DocsSection>

      <DocsSection id="limits" title="Limits">
        <p>
          Too many items make a chart hard to read. These are the recommended limits. When the data has more items, think
          about splitting it into smaller groups, or put the smallest ones together in an "Other" item, in{' '}
          {c('--color-chart-other')}.
        </p>
        <DocsSubsection id="line-charts" title="Line charts">
          <p>Use no more than five lines.</p>
        </DocsSubsection>
        <DocsSubsection id="stacked-area-charts" title="Stacked area charts">
          <p>
            Use no more than three lines if possible. Five is the hard maximum, because more makes the chart hard to read and
            understand. With more items, use a line chart.
          </p>
        </DocsSubsection>
        <DocsSubsection id="bar-and-column-charts" title="Bar and column charts">
          <p>
            When you compare different items, use no more than ten bars or columns. When the bars are the same kind of
            amount over time, like requests per month, going past ten can be fine.
          </p>
          <DocsTable
            columns={['Type', 'Limit']}
            rows={[
              ['Grouped', 'Four or fewer categories in each group, and about six groups at most'],
              ['Stacked', 'Five or fewer segments in each bar, and ten bars at most'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="pie-and-donut-charts" title="Pie and donut charts">
          <p>
            These charts compare portions, so use no more than five slices, and combine the small ones into "Other" when
            you can. Breu does not have pie or donut charts yet. If one is added, it follows this limit.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="choosing-colors" title="Choosing chart colors">
        <p>
          Charts have six colors, always used in the same order, plus two for money and one for the rest. Income is
          green, and expense is red.
        </p>
        <TokenTable
          rows={[
            { name: '--color-chart-1' },
            { name: '--color-chart-2' },
            { name: '--color-chart-3' },
            { name: '--color-chart-4' },
            { name: '--color-chart-5' },
            { name: '--color-chart-6' },
            { name: '--color-chart-income' },
            { name: '--color-chart-expense' },
            { name: '--color-chart-other' },
          ]}
        />
        <DocsSubsection id="not-only-color" title="Do not use color alone">
          <p>
            No large set of colors works for the whole range of color blindness and, at the same time, keeps a 3:1 contrast
            between every pair. So a chart must tell its items apart by more than color: a legend, a label next to the mark,
            or the name in the tooltip.
          </p>
        </DocsSubsection>
        <DocsSubsection id="adjacent-areas" title="Adjacent areas">
          <p>
            Charts that put areas side by side, like progress bars and pie charts, separate them with a gap or a dividing
            line. That gap or line must have 3:1 contrast against what is around it.
          </p>
        </DocsSubsection>
        <DocsSubsection id="marks" title="Marks">
          <p>
            Every mark, whether a line, a bar, an area or a slice, must have 3:1 contrast against the background. If a mark
            has an outline, either the outline or the fill must meet 3:1.
          </p>
          <p>
            There is no strict rule for the contrast between one mark and another. It helps to use colors with different
            lightness, so they are easier to tell apart.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <DocsSubsection id="contrast-requirements" title="Contrast requirements">
          <DocsTable
            columns={['Elements', 'Required contrast']}
            rows={[
              ['Marks to the background: lines, bars, areas', '3:1'],
              ['Any text to the background, like axis labels', '4.5:1'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="mark-contrast" title="Marks on the card">
          <p>
            Charts sit on a card, so marks are measured against {c('--color-bg-raised')}. The ratio is calculated from
            the real values of the tokens, in each mode.
          </p>
          <ContrastTable
            required={3}
            against="--color-bg-raised"
            tokens={[
              '--color-chart-1',
              '--color-chart-2',
              '--color-chart-3',
              '--color-chart-4',
              '--color-chart-5',
              '--color-chart-6',
              '--color-chart-income',
              '--color-chart-expense',
              '--color-chart-other',
            ]}
          />
          <p>
            Every chart color meets 3:1 in both modes. Keep it that way: a new color is only added to the set if it passes.
          </p>
        </DocsSubsection>
        <DocsSubsection id="axis-contrast" title="Axis">
          <ContrastTable required={3} against="--color-bg-raised" tokens={['--color-chart-axis']} />
          <p>Graph lines are soft on purpose, and are not measured: the axis and the labels carry the reading.</p>
        </DocsSubsection>
      </DocsSection>
    </DocsPage>
  )
}
