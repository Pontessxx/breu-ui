import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function AvatarStackAccessibilityPage() {
  return (
    <ComponentPage
      name="AvatarStack"
      slug="avatarstack"
      description="AvatarStack shows several avatars in little space"
      status="Experimental"
      source="src/components/molecules/AvatarStack"
      storybookId="molecules-avatarstack"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>It is a group, reached with {c('Tab')} when it can open.</li>
          <li>Every avatar stays in the reading order, also the hidden ones.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Name the group</b> with {c('aria-label')}.</li>
          <li><b>Pass alt</b> in each avatar.</li>
          <li><b>Offer a list elsewhere</b> when names matter: touch screens have no hover.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>The component has not been tested with NVDA, JAWS or VoiceOver.</p>
      </DocsSection>
    </ComponentPage>
  )
}
