import { Bell } from 'lucide-react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { IconButton } from '../../../components/atoms/IconButton/IconButton.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { NotificationBadge } from '../../../components/molecules/NotificationBadge/NotificationBadge.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const row = { display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center', justifyContent: 'center' } as const
const bell = <IconButton icon={Bell} variant="ghost" aria-label="Notifications" />

export function NotificationBadgeGuidelinesPage() {
  return (
    <ComponentPage
      name="NotificationBadge"
      slug="notificationbadge"
      description="NotificationBadge puts a count or a dot on the corner of something, to say that there is news"
      status="Experimental"
      source="src/components/molecules/NotificationBadge"
      storybookId="molecules-notificationbadge"
    >
      <p>Use it when something the person can open has news that they have not seen.</p>

      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li><b>Host:</b> the button or avatar that carries the notice.</li>
          <li><b>Badge:</b> a count, or a dot, in the corner. A ring in the color of the page separates it from the host.</li>
          <li><b>Live region:</b> hidden text that a screen reader announces when the count changes.</li>
        </ul>
      </DocsSection>

      <DocsSection id="usage" title="Usage">
        <DocsSubsection id="count-or-dot" title="Count or dot">
          <DocsTable
            columns={['Use', 'When']}
            rows={[
              ['Count', 'The number helps the person decide, like unread messages or pending approvals.'],
              ['Dot', 'There is news, but the number would mean nothing or change too fast.'],
            ]}
          />
          <p>The badge is hidden at zero, so there is no empty badge to design.</p>
        </DocsSubsection>

        <DocsSubsection id="meaning" title="One meaning per badge">
          <p>
            A badge means “there is something you have not seen here”. Do not use it for a state that never clears, or for
            marketing. If everything has a badge, none of them is read.
          </p>
        </DocsSubsection>

        <DocsSubsection id="colors" title="Colors">
          <p>
            Keep {c('primary')} for news. Use {c('color')} when the color helps to read the notice, like red for something
            that failed, and use the same color for the same kind of notice everywhere. The color only adds to the{' '}
            {c('label')}, which must still say what is counted. The number is small text, so it needs 4.5:1 against the
            badge color, in both themes; the dot needs 3:1 against the page.
          </p>
        </DocsSubsection>

        <DocsSubsection id="placement" title="Placement">
          <p>
            {c('top-end')} is for a count of news. {c('bottom-end')} is for the state of a person, like online. Do not put
            two badges on the same host.
          </p>
          <DoDont
            do="One badge on a host."
            dont="A count and a dot on the same host."
            doSample={
              <div style={row}>
                <NotificationBadge count={3} label="unread notifications">
                  {bell}
                </NotificationBadge>
              </div>
            }
            dontSample={
              <div style={row}>
                <NotificationBadge dot label="Online" placement="bottom-end">
                  <NotificationBadge count={3} label="unread notifications">
                    {bell}
                  </NotificationBadge>
                </NotificationBadge>
              </div>
            }
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="motion" title="Motion">
        <ul>
          <li>
            Animate to call attention to a <b>change</b>: a badge that appears, a number that goes up. A badge that was there
            when the page opened does not move.
          </li>
          <li>
            The motion uses the duration and the curve of the system ({c('--duration-base')}, {c('--ease-enter')}), so it
            matches the toast and the dialog.
          </li>
          <li>With reduced motion on, the badge and the number change without moving.</li>
          <li>The number pops on every change. For a count that changes many times a second, leave {c('animate')} off.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
