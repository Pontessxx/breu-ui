import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function DateRangePickerAccessibilityPage() {
  return (
    <ComponentPage
      name="DateRangePicker"
      slug="daterangepicker"
      description="DateRangePicker chooses a period, with a calendar and shortcuts for the common ones"
      status="Experimental"
      source="src/components/molecules/DateRangePicker"
      storybookId="molecules-daterangepicker"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>The calendar is a grid. Arrow keys move by day and by week, {c('Home')} and {c('End')} go to the start and the end of the week.</li>
          <li>{c('PageUp')} and {c('PageDown')} change the month. With {c('Shift')}, the year.</li>
          <li>Each day has its full date as name, and says if it starts or ends the range.</li>
          <li>Today is marked for screen readers too.</li>
          <li>{c('Escape')} closes, and focus goes back to the button.</li>
          <li>What is chosen is announced as you pick.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Name the picker</b> with {c('aria-label')}.</li>
          <li><b>Show the period</b> somewhere on the page after applying it.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>The component has not been tested with NVDA, JAWS or VoiceOver, nor on a real phone.</p>
      </DocsSection>
    </ComponentPage>
  )
}
