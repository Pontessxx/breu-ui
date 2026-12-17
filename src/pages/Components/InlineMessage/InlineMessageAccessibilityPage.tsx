import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function InlineMessageAccessibilityPage() {
  return (
    <ComponentPage
      name="InlineMessage"
      slug="inlinemessage"
      description="InlineMessage is used to inform the user about the result of an action within the content"
      status="Experimental"
      source="src/components/molecules/InlineMessage"
      storybookId="molecules-inlinemessage"
    >
      <p>Primer has no accessibility page for InlineMessage. These are the rules of the Breu component.</p>

      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>A critical message has {c('role="alert"')}; the others have {c('role="status"')}.</li>
          <li>The icon is decorative. The text must carry the meaning on its own, without color.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Announce the result of a failed action</b> right after it.</li>
          <li>
            <b>Keep a live region ready when the announcement matters.</b> Some screen readers do not read a status region
            that enters the page already filled. Render an empty {c('role="status"')} container first and put the message
            inside it.
          </li>
          <li><b>Link a field to its message</b> with {c('aria-describedby')}. {c('FormControl')} does it for you.</li>
          <li><b>Write what the icon says.</b> “Could not save”, not only the reason.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>This component has not been tested with NVDA, JAWS or VoiceOver.</p>
      </DocsSection>
    </ComponentPage>
  )
}
