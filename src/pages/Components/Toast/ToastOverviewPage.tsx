import { Undo2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { Toast, type ToastVariant } from '../../../components/molecules/Toast/Toast.tsx'
import { ToastProvider, type ToastPosition } from '../../../components/molecules/Toast/ToastProvider.tsx'
import { useToast } from '../../../components/molecules/Toast/useToast.ts'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { Toast } from './components/molecules/Toast/Toast.tsx'"
const HOOK = "import { useToast } from './components/molecules/Toast/useToast.ts'"
const PROVIDER = "import { ToastProvider } from './components/molecules/Toast/ToastProvider.tsx'"
const row = { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' } as const

function DefaultDemo() {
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

const VARIANTS: [ToastVariant, string][] = [
  ['info', 'A new version is available'],
  ['success', 'Profile saved'],
  ['warning', 'You are offline'],
  ['critical', 'Upload failed'],
  ['loading', 'Sending invite'],
]

function VariantsDemo() {
  const toast = useToast()
  return (
    <div style={row}>
      {VARIANTS.map(([variant, title]) => (
        <Button
          key={variant}
          size="sm"
          onClick={() =>
            toast.show(
              <Toast variant={variant}>
                <Toast.Title>{title}</Toast.Title>
              </Toast>,
            )
          }
        >
          {variant}
        </Button>
      ))}
      <Button size="sm" variant="ghost" onClick={() => toast.dismiss()}>
        Dismiss all
      </Button>
    </div>
  )
}

function UndoDemo() {
  const toast = useToast()
  const [archived, setArchived] = useState(false)
  const archive = () => {
    setArchived(true)
    toast.show(
      <Toast variant="success">
        <Toast.Title>Job archived</Toast.Title>
        <Toast.Action leadingVisual={Undo2} onClick={() => setArchived(false)}>
          Undo
        </Toast.Action>
      </Toast>,
    )
  }
  return (
    <Button onClick={archive} disabled={archived}>
      {archived ? 'Job archived' : 'Archive job'}
    </Button>
  )
}

function UploadDemo() {
  const toast = useToast()
  const timer = useRef(0)
  const [running, setRunning] = useState(false)
  useEffect(() => () => window.clearInterval(timer.current), [])

  const view = (progress: number) => (
    <Toast variant="loading" progress={progress}>
      <Toast.Title>Uploading resume.pdf</Toast.Title>
    </Toast>
  )
  const upload = () => {
    let progress = 0
    const id = toast.show(view(progress))
    setRunning(true)
    timer.current = window.setInterval(() => {
      progress += 10
      if (progress < 100) return toast.update(id, view(progress))
      window.clearInterval(timer.current)
      setRunning(false)
      toast.update(
        id,
        <Toast variant="success">
          <Toast.Title>resume.pdf uploaded</Toast.Title>
        </Toast>,
      )
    }, 400)
  }
  return (
    <Button onClick={upload} disabled={running}>
      Upload file
    </Button>
  )
}

function DurationDemo() {
  const toast = useToast()
  const show = (duration: number, title: string) =>
    toast.show(
      <Toast duration={duration}>
        <Toast.Title>{title}</Toast.Title>
      </Toast>,
    )
  return (
    <div style={row}>
      <Button size="sm" onClick={() => show(10000, 'Closes in 10 seconds')}>
        10 seconds
      </Button>
      <Button size="sm" onClick={() => show(0, 'Stays until you close it')}>
        Stays
      </Button>
    </div>
  )
}

function StackDemo() {
  const toast = useToast()
  const next = useRef(0)
  return (
    <Button
      size="sm"
      onClick={() =>
        toast.show(
          <Toast variant="success" duration={10000}>
            <Toast.Title>Job {++next.current} saved</Toast.Title>
          </Toast>,
        )
      }
    >
      Add to the stack
    </Button>
  )
}

function TimeLineDemo() {
  const toast = useToast()
  return (
    <Button
      size="sm"
      onClick={() =>
        toast.show(
          <Toast variant="success" showProgressBar>
            <Toast.Title>Saved, with the time line</Toast.Title>
          </Toast>,
        )
      }
    >
      Add with the time line
    </Button>
  )
}

const POSITIONS: ToastPosition[] = ['top-start', 'top-center', 'top-end', 'bottom-start', 'bottom-center', 'bottom-end']

function PositionButton({ position }: { position: ToastPosition }) {
  const toast = useToast()
  return (
    <Button
      size="sm"
      onClick={() =>
        toast.show(
          <Toast>
            <Toast.Title>{position}</Toast.Title>
          </Toast>,
        )
      }
    >
      {position}
    </Button>
  )
}

export function ToastOverviewPage() {
  return (
    <ComponentPage
      name="Toast"
      slug="toast"
      description="A toast is a brief message that floats in a corner of the screen to confirm something that happened"
      status="Experimental"
      source="src/components/molecules/Toast"
      storybookId="molecules-toast"
    >
      <p>
        A toast confirms something that already happened and then leaves. For a message people have to read or solve, use
        {' '}{c('Banner')} or {c('InlineMessage')}.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="setup" title="Setup">
          <p>
            Put one {c('ToastProvider')} near the root. Then {c('useToast')} gives you {c('show')}, {c('update')} and{' '}
            {c('dismiss')}. See <Link inline to="/hooks/useToast">useToast</Link>.
          </p>
          <CodeExample imports={[PROVIDER, HOOK, IMPORT]} name="SaveButton" code={`const toast = useToast()

<Button onClick={() => toast.show(
  <Toast variant="success">
    <Toast.Title>Changes saved</Toast.Title>
  </Toast>
)}>
  Save changes
</Button>`}>
            <DefaultDemo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="variants" title="Variants">
          <p>
            The mark says the state. A {c('loading')} or {c('critical')} toast stays until it changes or is closed. Three
            show at once, and the older ones wait behind.
          </p>
          <CodeExample imports={[IMPORT]} name="ToastVariants" code={`<Toast variant="info">…</Toast>
<Toast variant="success">…</Toast>
<Toast variant="warning">…</Toast>
<Toast variant="critical">…</Toast>
<Toast variant="loading">…</Toast>`}>
            <VariantsDemo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="action" title="With an action">
          <p>The action sits beside the text and takes the place of the × button. The toast stays for 8 seconds; Escape or a drag closes it sooner.</p>
          <CodeExample imports={["import { Undo2 } from 'lucide-react'", IMPORT]} name="UndoToast" code={`<Toast variant="success">
  <Toast.Title>Job archived</Toast.Title>
  <Toast.Action leadingVisual={Undo2} onClick={restore}>Undo</Toast.Action>
</Toast>`}>
            <UndoDemo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="progress" title="Progress of a task">
          <p>
            {c('progress')} shows a ProgressBar. Call {c('update')} with the same id to move it, and to say it is done.
          </p>
          <CodeExample imports={[HOOK, IMPORT]} name="UploadToast" code={`const id = toast.show(
  <Toast variant="loading" progress={0}>
    <Toast.Title>Uploading resume.pdf</Toast.Title>
  </Toast>
)

toast.update(id,
  <Toast variant="success">
    <Toast.Title>resume.pdf uploaded</Toast.Title>
  </Toast>
)`}>
            <UploadDemo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="duration" title="Time on screen">
          <p>
            Five seconds by default, eight with an action. The time stops while the pointer or the focus is on
            the notifications, and while the tab is hidden. Drag a toast to the side to dismiss it.
          </p>
          <CodeExample imports={[IMPORT]} name="ToastDuration" code={`<Toast duration={10000}>…</Toast>
<Toast duration={0}>…</Toast>`}>
            <DurationDemo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="stack" title="Stack">
          <p>
            The newest toast is in front, and the older ones peek behind it. The stack opens on hover and on focus.{' '}
            {c('expand')} keeps it open.
          </p>
          <CodeExample imports={[PROVIDER]} name="ToastStack" code={`<ToastProvider limit={3} expand={false}>
  <App />
</ToastProvider>`}>
            <StackDemo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="time-line" title="With the time line">
          <p>{c('showProgressBar')} draws the time left, on one toast or on all of them. The time does not change.</p>
          <CodeExample imports={[PROVIDER, IMPORT]} name="ToastTimeLine" code={`<Toast showProgressBar>…</Toast>

<ToastProvider showProgressBar>
  <App />
</ToastProvider>`}>
            <TimeLineDemo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="position" title="Position">
          <p>Set it once, in the provider. {c('limit')} says how many show at once.</p>
          <CodeExample imports={[PROVIDER]} name="ToastPosition" code={`<ToastProvider position="top-center" limit={3}>
  <App />
</ToastProvider>`}>
            <div style={row}>
              {POSITIONS.map((position) => (
                <ToastProvider key={position} position={position}>
                  <PositionButton position={position} />
                </ToastProvider>
              ))}
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('variant'), c("'info' | 'success' | 'warning' | 'critical' | 'loading'"), c('info'), 'Toast. The state.'],
            [c('duration'), c('number'), c('5000 / 8000'), 'Toast. Milliseconds; 0 stays. 8000 with an action.'],
            [c('progress'), c('number'), '–', 'Toast. 0 to 100.'],
            [c('leadingVisual'), c('Icon component'), 'By variant', 'Toast. Another icon.'],
            [c('position'), c("'top-…' | 'bottom-…'"), c('bottom-end'), 'ToastProvider. start, center or end.'],
            [c('limit'), c('number'), c('3'), 'ToastProvider. How many show in the stack.'],
            [c('expand'), c('boolean'), c('false'), 'ToastProvider. The stack is always open.'],
            [c('showProgressBar'), c('boolean'), c('false'), 'Toast and ToastProvider. Draws the time left.'],
          ]}
        />
        <p>
          {c('Toast.Title')} is required. {c('Toast.Description')} and {c('Toast.Action')} are optional. An action closes the
          toast, unless its click calls {c('preventDefault')}.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
