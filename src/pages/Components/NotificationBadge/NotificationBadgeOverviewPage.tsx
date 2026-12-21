import { Bell } from 'lucide-react'
import { useState } from 'react'
import { Avatar } from '../../../components/atoms/Avatar/Avatar.tsx'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { IconButton } from '../../../components/atoms/IconButton/IconButton.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { NotificationBadge } from '../../../components/molecules/NotificationBadge/NotificationBadge.tsx'
import { NOTIFICATION_BADGE_SIZES } from '../../../components/molecules/NotificationBadge/sizes.ts'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const row = { display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center', justifyContent: 'center' } as const

const IMPORTS = [
  "import { Bell } from 'lucide-react'",
  "import { IconButton } from './components/atoms/IconButton/IconButton.tsx'",
  "import { NotificationBadge } from './components/molecules/NotificationBadge/NotificationBadge.tsx'",
]

function AnimatedDemo() {
  const [count, setCount] = useState(2)
  return (
    <div style={row}>
      <NotificationBadge label="unread notifications" count={count} animate>
        <IconButton icon={Bell} variant="ghost" aria-label="Notifications" />
      </NotificationBadge>
      <Button variant="secondary" onClick={() => setCount(count + 1)}>
        New message
      </Button>
      <Button variant="ghost" onClick={() => setCount(0)}>
        Read all
      </Button>
    </div>
  )
}

export function NotificationBadgeOverviewPage() {
  return (
    <ComponentPage
      name="NotificationBadge"
      slug="notificationbadge"
      description="NotificationBadge puts a count or a dot on the corner of something, to say that there is news"
      status="Experimental"
      source="src/components/molecules/NotificationBadge"
      storybookId="molecules-notificationbadge"
    >
      <p>
        It wraps what carries the notice, like an {c('IconButton')} or an {c('Avatar')}. The number is a {c('CounterLabel')}.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="count" title="Count">
          <p>The badge disappears when the count is zero, so you can pass the number as it comes.</p>
          <CodeExample
            imports={IMPORTS}
            name="NotificationsButton"
            code={`<NotificationBadge count={3} label="unread notifications">
  <IconButton icon={Bell} variant="ghost" aria-label="Notifications" />
</NotificationBadge>`}
          >
            <div style={row}>
              <NotificationBadge count={3} label="unread notifications">
                <IconButton icon={Bell} variant="ghost" aria-label="Notifications" />
              </NotificationBadge>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="max" title="Large numbers">
          <p>
            From {c('max')} up, the number becomes {c('99+')}. The default is 99. A screen reader hears the same shortened
            text.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="BusyInbox"
            code={`<NotificationBadge count={120} label="unread notifications">
  <IconButton icon={Bell} variant="ghost" aria-label="Notifications" />
</NotificationBadge>`}
          >
            <div style={row}>
              <NotificationBadge count={120} label="unread notifications">
                <IconButton icon={Bell} variant="ghost" aria-label="Notifications" />
              </NotificationBadge>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="dot" title="Dot">
          <p>
            A dot says that there is something new, without saying how much. Without {c('count')}, it shows whenever{' '}
            {c('dot')} is on. With {c('count')}, it shows while the count is above zero. The size follows the one of what
            carries it.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="ActivityDot"
            code={`<NotificationBadge dot label="New activity">
  <IconButton icon={Bell} variant="ghost" aria-label="Activity" />
</NotificationBadge>`}
          >
            <div style={row}>
              <NotificationBadge dot label="New activity">
                <IconButton icon={Bell} variant="ghost" aria-label="Activity" />
              </NotificationBadge>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="colors" title="Colors">
          <p>
            {c('color')} takes any Breu color, by its name without {c('--color-')}, for the background of the number and for
            the dot. The number uses the base color on a {c('-subtle')} background, like {c('info')} on {c('info-subtle')}, then the matching {c('on-')} color when there is one, like {c('on-danger')}, and the page
            background otherwise. {c('textColor')} picks the color of the number.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="BadgeColors"
            code={`<NotificationBadge count={3} color="danger" label="unread messages">
  <IconButton icon={Bell} variant="ghost" aria-label="Messages" />
</NotificationBadge>
<NotificationBadge count={12} color="accent-subtle" textColor="accent" label="new transactions">
  <IconButton icon={Bell} variant="ghost" aria-label="Transactions" />
</NotificationBadge>
<NotificationBadge dot color="success" label="Online">
  <IconButton icon={Bell} variant="ghost" aria-label="Status" />
</NotificationBadge>`}
          >
            <div style={row}>
              <NotificationBadge count={3} color="danger" label="unread messages">
                <IconButton icon={Bell} variant="ghost" aria-label="Messages" />
              </NotificationBadge>
              <NotificationBadge count={12} color="accent-subtle" textColor="accent" label="new transactions">
                <IconButton icon={Bell} variant="ghost" aria-label="Transactions" />
              </NotificationBadge>
              <NotificationBadge dot color="success" label="Online">
                <IconButton icon={Bell} variant="ghost" aria-label="Status" />
              </NotificationBadge>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="avatar" title="On an avatar">
          <p>
            Use {c('bottom-end')} for the state of a person, like online. Pass the size of the avatar to the dot.
          </p>
          <CodeExample
            imports={[
              "import { Avatar } from './components/atoms/Avatar/Avatar.tsx'",
              "import { NotificationBadge } from './components/molecules/NotificationBadge/NotificationBadge.tsx'",
            ]}
            name="OnlineAvatar"
            code={`<NotificationBadge dot label="Online" placement="bottom-end" size="lg">
  <Avatar name="Ada Lovelace" size="lg" />
</NotificationBadge>`}
          >
            <div style={row}>
              {NOTIFICATION_BADGE_SIZES.map((size) => (
                <NotificationBadge key={size} dot label="Online" placement="bottom-end" size={size}>
                  <Avatar name="Ada Lovelace" size={size} />
                </NotificationBadge>
              ))}
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="animate" title="Animate">
          <p>
            With {c('animate')}, the badge pops in when it appears, and the number pops when it changes. The first render
            and a badge that is already there do not animate. With reduced motion on, nothing moves.
          </p>
          <CodeExample
            imports={[...IMPORTS, "import { Button } from './components/atoms/Button/Button.tsx'"]}
            name="AnimatedBell"
            setup="const [count, setCount] = useState(2)"
            code={`<NotificationBadge count={count} label="unread notifications" animate>
  <IconButton icon={Bell} variant="ghost" aria-label="Notifications" />
</NotificationBadge>
<Button onClick={() => setCount(count + 1)}>New message</Button>
<Button variant="ghost" onClick={() => setCount(0)}>Read all</Button>`}
          >
            <AnimatedDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('label'), c('string'), '–', 'What is counted, for screen readers. With a count: “unread notifications”. Alone: the whole phrase.'],
            [c('count'), c('number'), '–', 'How many. At zero, the badge is hidden.'],
            [c('dot'), c('boolean'), c('false'), 'A dot instead of the number.'],
            [c('max'), c('number'), c('99'), 'Above it, the number reads as 99+.'],
            [c('size'), c("'xs' | 'sm' | 'md' | 'lg' | 'xl'"), c('md'), 'The size of the dot. The number has one size, from CounterLabel.'],
            [c('placement'), c("'top-end' | 'bottom-end'"), c('top-end'), 'The corner.'],
            [c('animate'), c('boolean'), c('false'), 'Pops in, and pops when the number changes.'],
            [c('color'), c('ColorToken'), c('primary'), 'Any Breu color, for the background of the number and for the dot.'],
            [c('textColor'), c('ColorToken'), '–', 'Any Breu color, for the number. By default, the base color of a -subtle background, the matching on- color, or the page background.'],
            [c('children'), c('ReactNode'), '–', 'What carries the notice.'],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
