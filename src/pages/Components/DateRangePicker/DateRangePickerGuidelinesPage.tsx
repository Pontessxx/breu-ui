import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

export function DateRangePickerGuidelinesPage() {
  return (
    <ComponentPage
      name="DateRangePicker"
      slug="daterangepicker"
      description="DateRangePicker chooses a period, with a calendar and shortcuts for the common ones"
      status="Experimental"
      source="src/components/molecules/DateRangePicker"
      storybookId="molecules-daterangepicker"
    >
      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li><b>Button</b>: the chosen period, or a placeholder.</li>
          <li><b>Shortcuts</b> (optional): the periods people use most.</li>
          <li><b>Calendar</b>: one month, with arrows to change it.</li>
          <li><b>Footer</b>: what is chosen, and Cancel and Apply.</li>
        </ul>
      </DocsSection>

      <DocsSection id="use" title="Usage">
        <ul>
          <li>Offer shortcuts for the periods your product uses most.</li>
          <li>Choosing a start date and then an end date works in any order: the dates are put in order.</li>
          <li>One date alone is a period of one day.</li>
          <li>On a phone the picker is a sheet from the bottom, and the shortcuts are hidden.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
