import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function SkeletonBoxAccessibilityPage() {
  return (
    <ComponentPage
      name="SkeletonBox"
      slug="skeletonbox"
      description="A placeholder for what is not text or an avatar, like an image"
      status="Experimental"
      source="src/components/atoms/SkeletonBox"
      storybookId="atoms-skeletonbox"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>It has {c('aria-hidden="true"')}: it is only visual.</li>
          <li>With reduced motion, the pulse gets much slower.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Announce the loading once</b> for the whole group, not once for each skeleton.</li>
          <li><b>Say what is loading,</b> like “Loading applications”. The text can be visually hidden.</li>
          <li>
            <b>Mark the region that updates</b> with {c('aria-busy="true"')} until the content is in, then{' '}
            {c('aria-busy="false"')}.
          </li>
          <li><b>Keep the status element in the page</b> from the start, and change its text.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>This component has not been tested with NVDA, JAWS or VoiceOver.</p>
      </DocsSection>
    </ComponentPage>
  )
}
