import { ProgressBar } from '../../../components/atoms/ProgressBar/ProgressBar.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const sample = { display: 'grid', gap: '0.5rem', width: '100%' } as const

export function ProgressBarGuidelinesPage() {
  return (
    <ComponentPage
      name="ProgressBar"
      slug="progressbar"
      description="A simple chart to show how complete something is, or the parts of a whole"
      status="Experimental"
      source="src/components/atoms/ProgressBar"
      storybookId="atoms-progressbar"
    >
      <p>Primer has no guidelines page for ProgressBar. These are the Breu rules, built from its overview.</p>

      <DocsSection id="when" title="When to use it">
        <ul>
          <li><b>The progress is known or can be estimated:</b> an upload, steps of a setup, a goal.</li>
          <li><b>The wait is about 3 seconds or more.</b> Shorter than that, there is no time to read it.</li>
          <li><b>Parts of a whole,</b> like applications by stage.</li>
          <li>When the length of the wait is unknown, use a Spinner or a Skeleton.</li>
        </ul>
      </DocsSection>

      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li><b>Show the value as text</b> beside the bar.</li>
          <li><b>With several parts, use colors that are easy to tell apart and add a legend.</b></li>
          <li><b>Few parts,</b> most of all in a narrow bar.</li>
        </ul>
        <DoDont
          do="Say what is being measured and how far it is."
          dont="Do not leave a bar with no text to explain it."
          doSample={
            <div style={sample}>
              <ProgressBar progress={64} aria-label="Uploading 9 of 14 photos" />
              <span>Uploading 9 of 14 photos</span>
            </div>
          }
          dontSample={
            <div style={sample}>
              <ProgressBar progress={64} aria-label="Progress" />
            </div>
          }
        />
      </DocsSection>
    </ComponentPage>
  )
}
