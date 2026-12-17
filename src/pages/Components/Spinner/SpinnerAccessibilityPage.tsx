import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function SpinnerAccessibilityPage() {
  return (
    <ComponentPage
      name="Spinner"
      slug="spinner"
      description="Spinner is an indeterminate loading indicator"
      status="Experimental"
      source="src/components/atoms/Spinner"
      storybookId="atoms-spinner"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>The drawing is hidden from assistive technology. The {c('srText')} is read in its place.</li>
          <li>It takes the color of the text around it.</li>
          <li>With reduced motion it keeps turning, more slowly, so that the product does not look frozen.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li>
            <b>Announce the loading with a live region.</b> A spinner that appears is not announced by itself. Keep a{' '}
            {c('role="status"')} element in the page and write the message in it.
          </li>
          <li><b>Announce the end,</b> or move focus to what arrived.</li>
          <li><b>With a custom color,</b> keep a contrast of at least 3:1 with the background.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>This component has not been tested with NVDA, JAWS or VoiceOver.</p>
      </DocsSection>
    </ComponentPage>
  )
}
