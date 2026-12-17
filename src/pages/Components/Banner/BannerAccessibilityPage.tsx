import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function BannerAccessibilityPage() {
  return (
    <ComponentPage
      name="Banner"
      slug="banner"
      description="Banner is used to highlight important information"
      status="Experimental"
      source="src/components/molecules/Banner"
      storybookId="molecules-banner"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>It is a {c('section')} landmark, named for the variant: Information, Success, Warning, Critical or Recommendation.</li>
          <li>The title is a heading, {c('h2')} by default, and stays one when it is visually hidden.</li>
          <li>The type is told by the icon and the region name, not only by color. The icon is decorative.</li>
          <li>The close button is named “Dismiss banner”.</li>
          <li>The banner can receive focus from code. It is not in the Tab order.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Move focus after dismissing.</b> The close button disappears with the banner: send focus somewhere useful.</li>
          <li><b>Give actions clear labels</b> that make sense out of context.</li>
          <li><b>Set the heading level</b> with {c('as')} so the page hierarchy stays in order.</li>
          <li><b>Tell people when a banner appears.</b> The component does not announce itself.</li>
        </ul>
      </DocsSection>

      <DocsSection id="appearing" title="A banner that appears after an action">
        <DocsTable
          columns={['Situation', 'What to do']}
          rows={[
            ['The person is blocked if they miss it, like errors after sending a form.', 'Move focus to the banner, with its ref.'],
            ['It has an action the person needs.', 'Consider moving focus to it.'],
            ['Their action removed the element that had focus, without changing page.', 'Move focus. The banner is a good target.'],
            ['It is not essential, like a success message.', <>Announce the text in a live region ({c('role="status"')}) that was already in the page. Do not move focus.</>],
          ]}
        />
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>This component has not been tested with NVDA, JAWS or VoiceOver.</p>
      </DocsSection>
    </ComponentPage>
  )
}
