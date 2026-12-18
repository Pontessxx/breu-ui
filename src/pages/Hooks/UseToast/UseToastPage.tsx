import { Button } from '../../../components/atoms/Button/Button.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { Toast } from '../../../components/molecules/Toast/Toast.tsx'
import { useToast } from '../../../components/molecules/Toast/useToast.ts'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { useSafeTimeout } from '../../../hooks/useSafeTimeout.ts'
import { c, hookLink } from '../helpers.tsx'
import { HookPage } from '../hook.tsx'

const IMPORTS = [
  "import { Button } from './components/atoms/Button/Button.tsx'",
  "import { Toast } from './components/molecules/Toast/Toast.tsx'",
  "import { useToast } from './components/molecules/Toast/useToast.ts'",
  "import { useSafeTimeout } from './hooks/useSafeTimeout.ts'",
]

function SaveDemo() {
  const toast = useToast()
  return (
    <Button
      onClick={() =>
        toast.show(
          <Toast variant="success">
            <Toast.Title>Changes saved</Toast.Title>
          </Toast>,
        )
      }
    >
      Save changes
    </Button>
  )
}

function SendDemo() {
  const toast = useToast()
  const { setSafeTimeout } = useSafeTimeout()
  const send = () => {
    const id = toast.show(
      <Toast variant="loading">
        <Toast.Title>Sending invite</Toast.Title>
      </Toast>,
    )
    setSafeTimeout(() => {
      toast.update(
        id,
        <Toast variant="success">
          <Toast.Title>Invite sent</Toast.Title>
        </Toast>,
      )
    }, 1500)
  }
  return <Button onClick={send}>Send invite</Button>
}

export function UseToastPage() {
  return (
    <HookPage
      name="useToast"
      source="src/components/molecules/Toast/useToast.ts"
      importFrom="./components/molecules/Toast/useToast.ts"
      related={[
        <>
          <Link inline to="/components/toast">Toast</Link>: the component you pass to {c('show')}, and the ToastProvider the hook needs.
        </>,
        <>
          <Link inline to="/patterns/notification-messaging">Notification messaging</Link>: when a toast is the right message.
        </>,
        <>{hookLink('useSafeTimeout')}: for a timer that changes a toast later.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>
            The hook only works under a {c('ToastProvider')}. It gives you the three functions that control the stack.
          </p>
          <CodeExample
            imports={IMPORTS.slice(0, 3)}
            name="SaveButton"
            setup="const toast = useToast()"
            code={`<Button onClick={() => toast.show(
  <Toast variant="success">
    <Toast.Title>Changes saved</Toast.Title>
  </Toast>
)}>
  Save changes
</Button>`}
          >
            <SaveDemo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="update" title="Update a toast">
          <p>
            {c('show')} returns an id. Pass it to {c('update')} when the state changes, like from sending to sent. The
            time to close starts over.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="SendInvite"
            setup={`const toast = useToast()
const { setSafeTimeout } = useSafeTimeout()

const send = () => {
  const id = toast.show(<Toast variant="loading"><Toast.Title>Sending invite</Toast.Title></Toast>)
  setSafeTimeout(() => {
    toast.update(id, <Toast variant="success"><Toast.Title>Invite sent</Toast.Title></Toast>)
  }, 1500)
}`}
            code={`<Button onClick={send}>Send invite</Button>`}
          >
            <SendDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <p>{c('useToast()')} takes no argument and returns an object. Called outside a {c('ToastProvider')}, it throws.</p>
        <DocsTable
          columns={['Function', 'Type', 'Description']}
          rows={[
            [c('show'), c('(toast: ReactElement) => string'), 'Shows a Toast and returns its id. Past the limit, it waits in a queue.'],
            [c('update'), c('(id: string, toast: ReactElement) => void'), 'Swaps the content of an open toast. The time restarts.'],
            [c('dismiss'), c('(id?: string) => void'), 'Closes one toast. Without an id, closes all of them.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>The toast is announced by the provider, in a live region, without taking focus.</li>
          <li>Never put the only way to do something in a toast. It disappears.</li>
          <li>A toast with an action, like Undo, stays longer, and pauses while it is hovered or focused.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
