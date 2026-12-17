import { DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { InlineMessage } from '../../../components/molecules/InlineMessage/InlineMessage.tsx'
import { ScenarioPage, Sample } from '../scenario.tsx'
import { c } from '../scenarios.tsx'

export function DelegatePage() {
  return (
    <ScenarioPage
      title="Delegate"
      description="Hand off work to a person or an automation, to be done on your behalf"
      intro={
        <p>
          Delegated work can run for minutes or days. The challenge is to keep people informed and in control while
          someone else, or something else, does it.
        </p>
      }
      where={[
        'Assign a task or a bill to another person.',
        'Set up an automation, like a rule that categorizes transactions.',
        'Schedule a recurring payment or a monthly report.',
        'Ask someone to review an expense.',
      ]}
      guidelines={[
        <>Use a dialog when the handoff needs structured input, and an inline control for a simple assignment.</>,
        <>Give every entry point a name that says what is handed off and to whom, like “Assign to Ana”.</>,
        <>Show the loading state on submit, then a status that stays next to the item. Do not leave a spinner running for long work.</>,
        <>Report progress with notifications and a live region, and show errors where they happened, with a way to recover.</>,
        <>Keep a readable record of who did what. Tell a person and an automation apart, with an avatar for people and an icon for automations.</>,
      ]}
    >
      <DocsSubsection id="confirm-handoff" title="Confirm the handoff and show progress in context">
        <p>
          Confirm that the work was received. Tell the person when it is done, or when it needs their attention. Never
          process in silence.
        </p>
        <DoDont
          do="Show a status next to the item that was handed off."
          dont="Only show a toast that disappears."
          doSample={<InlineMessage variant="info">Assigned to Ana · In review</InlineMessage>}
        />
      </DocsSubsection>

      <DocsSubsection id="decision-trail" title="Keep a decision trail and consistent words">
        <p>
          Show the status next to the item, use the same words everywhere (“Assigned”, “In review”, “Done”) and keep the
          history of what happened.
        </p>
      </DocsSubsection>

      <DocsSubsection id="failures" title="Show failures with clear next steps">
        <ul>
          <li>Say what failed, why, and what to do now.</li>
          <li>Treat a partial success as partial, not as a success.</li>
          <li>Match the weight of the message to the severity: an {c('InlineMessage')} for one item, a {c('Banner')} for a whole area.</li>
          <li>Ask for confirmation before anything destructive.</li>
        </ul>
        <DoDont
          do="Say what failed and how to fix it."
          dont="Say only that something went wrong."
          doSample={
            <Sample>
              <InlineMessage variant="critical">3 of 12 transactions were not categorized. Review them.</InlineMessage>
            </Sample>
          }
          dontSample={<InlineMessage variant="critical">Something went wrong.</InlineMessage>}
        />
      </DocsSubsection>

      <DocsSubsection id="steer" title="Let people steer after they delegate">
        <p>
          Let people pause, change and resume the work. Offer to accept, ask for changes or undo the result. Never apply a
          result with real impact, like a payment, without a review step. Give each task its own URL, so it can be shared.
        </p>
      </DocsSubsection>
    </ScenarioPage>
  )
}
