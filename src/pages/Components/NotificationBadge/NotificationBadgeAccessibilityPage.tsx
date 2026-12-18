import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function NotificationBadgeAccessibilityPage() {
  return (
    <ComponentPage
      name="NotificationBadge"
      slug="notificationbadge"
      description="NotificationBadge puts a count or a dot on the corner of something, to say that there is news"
      status="Experimental"
      source="src/components/molecules/NotificationBadge"
      storybookId="molecules-notificationbadge"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>The badge itself is hidden from screen readers. What they hear comes from a live region, so it is said once.</li>
          <li>
            The live region is a {c('role="status"')}, and it is always in the page. When the count changes, the new text is
            announced without moving focus.
          </li>
          <li>With a count, the text is the number and the {c('label')}: “3 unread notifications”. Above {c('max')}, it is “99+”.</li>
          <li>When the badge is hidden, the region is empty and says nothing.</li>
          <li>The motion stops with {c('prefers-reduced-motion')}.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li>
            <b>Name the host.</b> An icon button needs its own {c('aria-label')}, like “Notifications”. Do not put the count
            in it: the badge says it.
          </li>
          <li>
            <b>Write the {c('label')} as what is counted,</b> not as the number: “unread notifications”, “pending approvals”.
            For a dot alone, write the whole phrase: “New activity”.
          </li>
          <li>
            <b>Do not rely on the dot or on color.</b> A dot alone tells a sighted person that there is news, and the label
            tells everyone else. Say the same thing in the page the host opens.
          </li>
          <li>
            <b>Keep the count honest.</b> A region that is announced on every change is noisy. If the number changes quickly,
            update it less often.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>The component has not been tested with NVDA, JAWS or VoiceOver.</p>
      </DocsSection>
    </ComponentPage>
  )
}
