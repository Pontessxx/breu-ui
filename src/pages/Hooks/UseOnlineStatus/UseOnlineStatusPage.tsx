import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { InlineMessage } from '../../../components/molecules/InlineMessage/InlineMessage.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { useOnlineStatus } from '../../../hooks/useOnlineStatus.ts'
import { c, hookLink, stack } from '../helpers.tsx'
import { HookPage } from '../hook.tsx'

const IMPORTS = [
  "import { InlineMessage } from './components/molecules/InlineMessage/InlineMessage.tsx'",
  "import { useOnlineStatus } from './hooks/useOnlineStatus.ts'",
]

function OnlineDemo() {
  const online = useOnlineStatus()
  return (
    <div style={stack}>
      <p style={{ margin: 0 }}>
        Connection: <strong data-testid="online">{online ? 'online' : 'offline'}</strong>
      </p>
      {!online && <InlineMessage variant="unavailable">You are offline. Check the connection and try again.</InlineMessage>}
    </div>
  )
}

export function UseOnlineStatusPage() {
  return (
    <HookPage
      name="useOnlineStatus"
      source="src/hooks/useOnlineStatus.ts"
      importFrom="./hooks/useOnlineStatus.ts"
      related={[
        <>{hookLink('useToast')}: to tell the person when the connection goes and comes back.</>,
        <>{hookLink('useInterval')}: pause polling while there is no network.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Turn the network off, or pick Offline in the Network tab of the browser tools, and the message appears. It goes
            away by itself when the connection returns.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="ConnectionNotice"
            setup={`const online = useOnlineStatus()`}
            code={`{!online && (
  <InlineMessage variant="unavailable">
    You are offline. Check the connection and try again.
  </InlineMessage>
)}`}
          >
            <OnlineDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <p>{c('useOnlineStatus()')} takes no argument and returns a boolean.</p>
        <DocsTable
          columns={['Returns', 'Type', 'Description']}
          rows={[[c('online'), c('boolean'), 'False when the browser says there is no network. On the server it is true.']]}
        />
        <p>
          False can be trusted. True only means a connection exists: the server can still be down. Treat a failed request as
          the real answer.
        </p>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>The notice must be announced. {c('InlineMessage')} is a {c('role="status"')}, so it is read when it appears.</li>
          <li>Say what the person can do, not only that the network is gone. Do not lose what they typed.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
