import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function AvatarAccessibilityPage() {
  return (
    <ComponentPage
      name="Avatar"
      slug="avatar"
      description="Avatar is an image that represents a person or an organization"
      status="Experimental"
      source="src/components/atoms/Avatar"
      storybookId="atoms-avatar"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>With empty {c('alt')} the avatar is hidden from screen readers.</li>
          <li>With {c('alt')} it is an image with that name.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Pass alt</b> when the name is not written next to the avatar.</li>
          <li><b>Leave alt empty</b> when it is, so the name is not read twice.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>The component has not been tested with NVDA, JAWS or VoiceOver.</p>
      </DocsSection>
    </ComponentPage>
  )
}
