import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function TokenAccessibilityPage() {
  return (
    <ComponentPage
      name="Token"
      slug="token"
      description="Token is a compact representation of an object, typically used to show a collection of related metadata"
      status="Experimental"
      source="src/components/atoms/Token"
      storybookId="atoms-token"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>It is a {c('span')} unless {c('as')} says link or button.</li>
          <li>A removable static token has a button named “Remove” plus its text.</li>
          <li>A removable link or button adds “(press backspace or delete to remove)” to its name.</li>
          <li>The leading visual is decorative.</li>
          <li>The remove button has a click area of at least 1.5rem (24px).</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Move focus after removing</b> a token, to the next one or to the field.</li>
          <li><b>Check the contrast</b> of a custom label color: the text needs 4.5:1 on its background.</li>
          <li><b>Put tokens of a group in a list,</b> with a name.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>
          The contrast of label colors was not measured, and the component has not been tested with NVDA, JAWS or VoiceOver.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
