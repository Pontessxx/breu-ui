import { SkeletonText } from '../../../components/atoms/SkeletonText/SkeletonText.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

export function SkeletonTextGuidelinesPage() {
  return (
    <ComponentPage
      name="SkeletonText"
      slug="skeletontext"
      description="A placeholder for loading text"
      status="Experimental"
      source="src/components/atoms/SkeletonText"
      storybookId="atoms-skeletontext"
    >
      <p>Primer has no guidelines page for this component. These rules come from its Loading pattern.</p>

      <DocsSection id="when" title="When to use it">
        <ul>
          <li>Use it where a title, a name or a paragraph is loading.</li>
          <li>Show each item as soon as it arrives, without waiting for the whole list.</li>
          <li>When progress is known, use a ProgressBar.</li>
        </ul>
        <DoDont
          do="Match the size and the number of lines of the real text."
          dont="Do not fill the screen with lines when one short text is loading."
          doSample={
            <div style={{ width: '100%' }}>
              <SkeletonText lines={3} />
            </div>
          }
          dontSample={
            <div style={{ width: '100%' }}>
              <SkeletonText lines={10} />
            </div>
          }
        />
      </DocsSection>
    </ComponentPage>
  )
}
