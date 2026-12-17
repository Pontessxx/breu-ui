import { SkeletonBox } from '../../../components/atoms/SkeletonBox/SkeletonBox.tsx'
import { Spinner } from '../../../components/atoms/Spinner/Spinner.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

export function SkeletonBoxGuidelinesPage() {
  return (
    <ComponentPage
      name="SkeletonBox"
      slug="skeletonbox"
      description="A placeholder for what is not text or an avatar, like an image"
      status="Experimental"
      source="src/components/atoms/SkeletonBox"
      storybookId="atoms-skeletonbox"
    >
      <p>Primer has no guidelines page for this component. These rules come from its Loading pattern.</p>

      <DocsSection id="when" title="When to use it">
        <ul>
          <li>Use it for large content that is not text, like an image or a chart.</li>
          <li>Show each item as soon as it arrives, without waiting for the whole list.</li>
          <li>When progress is known, use a ProgressBar.</li>
        </ul>
        <DoDont
          do="Reserve the size of the real content."
          dont="Do not use it for a tiny action. A spinner is enough."
          doSample={
            <div style={{ width: '100%' }}>
              <SkeletonBox height="6rem" />
            </div>
          }
          dontSample={
            <Spinner />
          }
        />
      </DocsSection>
    </ComponentPage>
  )
}
