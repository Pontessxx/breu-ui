import { Copy } from 'lucide-react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { CopyButton } from '../../../components/atoms/CopyButton/CopyButton.tsx'
import { DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { InlineMessage } from '../../../components/molecules/InlineMessage/InlineMessage.tsx'
import { ScenarioPage, Sample } from '../scenario.tsx'
import { c } from '../scenarios.tsx'

export function CopyPage() {
  return (
    <ScenarioPage
      title="Copy"
      description="Put content on the clipboard, like an account number, a link or a code block"
      intro={
        <p>
          Copying looks simple, but it needs care: the person has to know it worked, whether they see the screen or use a
          screen reader, and a write that the browser rejects must not fail in silence.
        </p>
      }
      where={[
        'Copy an account or a transaction number.',
        'Copy a link to a report or a filtered view.',
        'Copy a code block in the documentation.',
        'Copy the text of an error to send to support.',
      ]}
      patterns={{
        'notification-messaging': 'Confirm the copy in place or with a toast.',
        'errors-and-degraded-states': 'Say what to do when the clipboard is blocked.',
      }}
      guidelines={[
        <>Use the {c('CopyButton')} first. It writes to the clipboard and swaps the icon when it worked.</>,
        <>Put it right next to the content, as an icon button. For a long value, show it in a read-only field and select it all on focus.</>,
        <>Give it a label that names the content, like “Copy account number”, and announce the result in a live region.</>,
        <>If the clipboard write fails, show an {c('InlineMessage')} in the critical state and let the person select the text by hand.</>,
      ]}
    >
      <DocsSubsection id="single-click" title="Make the copy a single click, next to the content">
        <p>
          The button sits beside what it copies and is always visible. Do not show it only on hover: people who use a
          keyboard or a touch screen would not find it.
        </p>
        <DoDont
          do="Keep the copy button visible, next to the value."
          dont="Hide the button until the pointer is over the value."
          doSample={
            <Sample>
              <span className="scenario-value">
                4417 1234 5678 9113
                <CopyButton value="4417 1234 5678 9113" />
              </span>
            </Sample>
          }
          dontSample={
            <Sample>
              <span className="scenario-value">4417 1234 5678 9113</span>
            </Sample>
          }
        />
      </DocsSubsection>

      <DocsSubsection id="confirm-quickly" title="Confirm the copy without making people wait">
        <ul>
          <li>Swap the icon to a check for about two seconds, then go back.</li>
          <li>Show success only after the clipboard write resolves, never before.</li>
          <li>Use a spinner only when the value has to come from the server first.</li>
        </ul>
      </DocsSubsection>

      <DocsSubsection id="screen-readers" title="Confirm the copy for screen reader users too">
        <p>
          The icon swap is visual. Pair it with a message in a visually hidden live region, like “Account number copied”. The
          {' '}{c('CopyButton')} already does this with “Copied” and “Could not copy”. For a different message, use the{' '}
          {c('useCopyToClipboard')} hook and write your own.
        </p>
      </DocsSubsection>

      <DocsSubsection id="name-it" title="Name what is being copied">
        <DoDont
          do="Say what goes to the clipboard."
          dont="Use a bare “Copy” when the target is not obvious."
          doSample={<Button leadingVisual={Copy}>Copy account number</Button>}
          dontSample={<Button leadingVisual={Copy}>Copy</Button>}
        />
      </DocsSubsection>

      <DocsSubsection id="fail-loudly" title="Do not let a copy fail in silence">
        <p>
          Show an inline error, announce it, and offer a way to copy by hand. If the copy can never work in that context,
          remove the button instead of leaving it disabled.
        </p>
        <DoDont
          do="Say that it failed and how to get the value."
          dont="Do nothing, so the person pastes an old value."
          doSample={<InlineMessage variant="critical">Could not copy. Select the number and press Ctrl+C.</InlineMessage>}
        />
      </DocsSubsection>
    </ScenarioPage>
  )
}
