import { RefreshCw, WifiOff } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { TextInput } from '../../../components/atoms/TextInput/TextInput.tsx'
import { Banner } from '../../../components/molecules/Banner/Banner.tsx'
import { Blankslate } from '../../../components/molecules/Blankslate/Blankslate.tsx'
import { Card } from '../../../components/molecules/Card/Card.tsx'
import { DocsExample } from '../../../components/molecules/DocsExample/DocsExample.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { FormControl } from '../../../components/molecules/FormControl/FormControl.tsx'
import { InlineMessage } from '../../../components/molecules/InlineMessage/InlineMessage.tsx'
import { ShowcaseItem } from '../../../components/molecules/ShowcaseItem/ShowcaseItem.tsx'
import { StatCard } from '../../../components/molecules/StatCard/StatCard.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

/** Uma parte da página falha; o resto continua. A nova tentativa recarrega só ela. */
function PartialFailureDemo() {
  const [state, setState] = useState<'failed' | 'loading' | 'ready'>('failed')
  const retry = () => {
    setState('loading')
    setTimeout(() => setState('ready'), 1200)
  }
  return (
    <div style={{ display: 'grid', gap: '0.75rem', gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))', width: '100%' }}>
      <StatCard>
        <StatCard.Label>Balance</StatCard.Label>
        <StatCard.Value>R$4,200</StatCard.Value>
      </StatCard>
      {state === 'ready' ? (
        <StatCard>
          <StatCard.Label>Spending this month</StatCard.Label>
          <StatCard.Value>R$2,640</StatCard.Value>
        </StatCard>
      ) : (
        <Card>
          <Card.Body>
            <Card.Heading as="h3">Spending this month</Card.Heading>
            <InlineMessage variant="critical">We could not load this figure.</InlineMessage>
            <div style={{ marginBlockStart: '0.5rem' }}>
              <Button size="sm" leadingVisual={RefreshCw} loading={state === 'loading'} loadingAnnouncement="Loading spending" onClick={retry}>
                {state === 'loading' ? 'Loading…' : 'Try again'}
              </Button>
            </div>
          </Card.Body>
        </Card>
      )}
    </div>
  )
}

/** Uma ação falhou: a pessoa não perde o que digitou. */
function FailedActionDemo() {
  const [failed, setFailed] = useState(true)
  return (
    <div style={{ display: 'grid', gap: '0.75rem', width: '100%', maxWidth: '24rem' }}>
      {failed && (
        <Banner variant="critical">
          <Banner.Title as="h3">We could not save the account</Banner.Title>
          <Banner.Description>Your changes are still here. Check your connection and try again.</Banner.Description>
        </Banner>
      )}
      <FormControl>
        <FormControl.Label>Account name</FormControl.Label>
        <TextInput defaultValue="Savings" />
      </FormControl>
      <div>
        <Button variant="primary" onClick={() => setFailed(false)}>
          Save account
        </Button>
      </div>
    </div>
  )
}

export function ErrorsAndDegradedStatesPage() {
  return (
    <DocsPage title="Errors and degraded states" description="How to tell people that something failed or is not fully available, and what they can do">
      <p>
        Things fail: a connection drops, a service is slow, one request out of five does not come back. The product is
        judged by what it does next. A good error says what happened, whether the person’s data is safe, and what to do. A
        degraded state keeps working as much as it can, and says what is missing.
      </p>

      <DocsSection id="kinds" title="Kinds of failure">
        <p>Pick the kind, and the kind tells you where the message goes and which component carries it.</p>
        <DocsTable
          columns={['Kind', 'Example', 'Where', 'Component']}
          rows={[
            ['Invalid input', 'A required field is empty', 'Next to the field', 'FormControl validation'],
            ['An action failed', 'The save did not go through', 'Where the action was, keeping what was typed', 'InlineMessage or Banner'],
            ['Nothing loaded', 'The list could not be fetched', 'In the area that is empty', 'Blankslate with a retry'],
            ['Part failed', 'One card of a dashboard did not load', 'In that part, not on the page', 'InlineMessage and a retry'],
            ['No connection', 'The device is offline', 'At the top of the page, until it ends', 'Banner'],
            ['No access, not found', 'A page that is gone or not allowed', 'The whole page', 'Blankslate'],
            ['The service is down', 'An outage', 'At the top of the product', 'Banner, critical'],
          ]}
        />
        <p>
          For the weight and the placement of a message, see <Link inline to="/patterns/notification-messaging">Notification messaging</Link>.
          For forms, see <Link inline to="/patterns/forms">Forms</Link>. For the screens that have nothing, see{' '}
          <Link inline to="/patterns/empty-states">Empty states</Link>.
        </p>
      </DocsSection>

      <DocsSection id="partial" title="When only part fails">
        <p>
          Keep the rest of the page. Put the error where the missing part would be, with its own retry, so one failure does not
          turn the whole page into an error.
        </p>
        <DocsExample>
          <PartialFailureDemo />
        </DocsExample>
      </DocsSection>

      <DocsSection id="failed-action" title="When an action fails">
        <p>
          Do not close the dialog, do not clear the fields and do not move the person to another page. Say what happened where
          they are looking, and keep what they typed.
        </p>
        <DocsExample>
          <FailedActionDemo />
        </DocsExample>
      </DocsSection>

      <DocsSection id="connection" title="Connection and outages">
        <p>
          A state that lasts needs a message that lasts. A toast disappears, so it cannot say “you are offline”. Use a banner at
          the top, and remove it when the problem ends.
        </p>
        <DocsExample>
          <Banner variant="warning">
            <Banner.Title as="h3">You are offline</Banner.Title>
            <Banner.Description>Changes are saved on this device and will be sent when you reconnect.</Banner.Description>
          </Banner>
        </DocsExample>
        <ul>
          <li>Say what still works. “You can keep adding transactions” is better than “Something went wrong”.</li>
          <li>Keep showing the data you already have, and mark it as not up to date.</li>
          <li>When the connection returns, say so, and sync without asking.</li>
        </ul>
      </DocsSection>

      <DocsSection id="whole-area" title="When nothing loads">
        <p>If the whole area failed, the area is the message. Keep the layout, say what happened and offer a retry.</p>
        <DocsExample>
          <Blankslate border narrow size="sm">
            <Blankslate.Visual>
              <WifiOff />
            </Blankslate.Visual>
            <Blankslate.Heading as="h3">We could not load your accounts</Blankslate.Heading>
            <Blankslate.Description>Check your connection and try again.</Blankslate.Description>
            <Blankslate.PrimaryAction leadingVisual={RefreshCw}>Try again</Blankslate.PrimaryAction>
          </Blankslate>
        </DocsExample>
      </DocsSection>

      <DocsSection id="writing" title="Writing the message">
        <DocsExample layout="row">
          <ShowcaseItem title="Do" tone="do" caption="What happened, what is safe, what to do.">
            <InlineMessage variant="critical">We could not send the payment. Your money was not moved. Try again.</InlineMessage>
          </ShowcaseItem>
          <ShowcaseItem title="Don’t" tone="dont" caption="A code and no way forward.">
            <InlineMessage variant="critical">Error 500: internal server error.</InlineMessage>
          </ShowcaseItem>
        </DocsExample>
        <ul>
          <li>Say it in the words of the person, not of the system. Leave the code for a link or a support reference.</li>
          <li>Do not blame: “We could not…” instead of “You entered…”.</li>
          <li>Say whether data or money is safe whenever the failure touches it.</li>
          <li>Give one next step. A retry button is better than “Please try again later”.</li>
        </ul>
      </DocsSection>

      <DocsSection id="retrying" title="Retrying">
        <ul>
          <li>Retry a read once, quietly, before showing an error. Do not retry a payment or anything that changes data without asking.</li>
          <li>A retry button shows that it is working, with the loading state of the button, and stays focusable.</li>
          <li>After a few failures, stop offering the same retry and say where to get help.</li>
        </ul>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>A message that appears by itself must be announced: a critical one with {c('role="alert"')}, the rest with {c('role="status"')}.</li>
          <li>After a failed submit, move focus to the first field with an error, or to a summary that links to each one.</li>
          <li>Do not rely on color. The icon and the words say it is an error.</li>
          <li>Keep the retry button where the error is, so a keyboard or screen reader user finds it next.</li>
        </ul>
      </DocsSection>

      <DocsSection id="components-used" title="Components used">
        <ul>
          <li><Link inline to="/components/banner">Banner</Link> and <Link inline to="/components/inlinemessage">InlineMessage</Link>, for the message.</li>
          <li><Link inline to="/components/blankslate">Blankslate</Link>, for an area that has nothing to show.</li>
          <li><Link inline to="/components/formcontrol">FormControl</Link>, for the message of a field.</li>
          <li><Link inline to="/components/button">Button</Link>, with its loading state, for the retry.</li>
        </ul>
      </DocsSection>
    </DocsPage>
  )
}
