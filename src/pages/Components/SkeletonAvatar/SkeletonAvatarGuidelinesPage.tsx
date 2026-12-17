import { SkeletonAvatar } from '../../../components/atoms/SkeletonAvatar/SkeletonAvatar.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

export function SkeletonAvatarGuidelinesPage() {
  return (
    <ComponentPage
      name="SkeletonAvatar"
      slug="skeletonavatar"
      description="A placeholder for a loading avatar"
      status="Experimental"
      source="src/components/atoms/SkeletonAvatar"
      storybookId="atoms-skeletonavatar"
    >
      <p>Primer has no guidelines page for this component. These rules come from its Loading pattern.</p>

      <DocsSection id="when" title="When to use it">
        <ul>
          <li>Use it where the picture of a person or a company is loading.</li>
          <li>Show each item as soon as it arrives, without waiting for the whole list.</li>
          <li>When progress is known, use a ProgressBar.</li>
        </ul>
        <DoDont
          do="Use the size and shape of the avatar that will come."
          dont="Do not use it for an icon that is part of the interface."
          doSample={
            <SkeletonAvatar size="3rem" />
          }
          dontSample={
            <SkeletonAvatar size="8rem" square />
          }
        />
      </DocsSection>
    </ComponentPage>
  )
}
