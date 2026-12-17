import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Spinner } from '../../../components/atoms/Spinner/Spinner.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

export function SpinnerGuidelinesPage() {
  return (
    <ComponentPage
      name="Spinner"
      slug="spinner"
      description="Spinner is an indeterminate loading indicator"
      status="Experimental"
      source="src/components/atoms/Spinner"
      storybookId="atoms-spinner"
    >
      <p>Primer has no guidelines page for Spinner. These rules come from its overview, accessibility and Loading pages.</p>

      <DocsSection id="when" title="When to use it">
        <ul>
          <li><b>Waits of about 1 to 3 seconds,</b> with no known end.</li>
          <li><b>One for the group,</b> not one for each item that is loading.</li>
          <li>For large areas of content, use skeletons. When progress is known, use a ProgressBar.</li>
          <li>For the action of a button, use its {'loading'} state instead of a spinner beside it.</li>
        </ul>
        <DoDont
          do="Show the wait where the action happened."
          dont="Do not put one spinner on each line of a list."
          doSample={<Button loading loadingAnnouncement="Saving job">Save job</Button>}
          dontSample={
            <div style={{ display: 'grid', gap: '0.5rem' }}>
              <Spinner size="sm" />
              <Spinner size="sm" />
              <Spinner size="sm" />
            </div>
          }
        />
      </DocsSection>
    </ComponentPage>
  )
}
