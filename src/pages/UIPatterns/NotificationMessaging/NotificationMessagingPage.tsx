import { CircleCheck, CircleX, Info, TriangleAlert, Undo2 } from 'lucide-react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { Banner } from '../../../components/molecules/Banner/Banner.tsx'
import { DocsExample } from '../../../components/molecules/DocsExample/DocsExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { InlineMessage } from '../../../components/molecules/InlineMessage/InlineMessage.tsx'
import { Label } from '../../../components/atoms/Label/Label.tsx'
import { Wireframe, WireframeRow } from '../../../components/molecules/Wireframe/Wireframe.tsx'
import { Toast } from '../../../components/molecules/Toast/Toast.tsx'
import { useToast } from '../../../components/molecules/Toast/useToast.ts'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'
import './NotificationMessagingPage.scss'

const c = (text: string) => <Code size="md">{text}</Code>

/** Os dois toasts do padrão, de verdade: uma confirmação e uma com desfazer. */
function ToastDemo() {
  const toast = useToast()
  return (
    <>
      <Button
        onClick={() =>
          toast.show(
            <Toast variant="success">
              <Toast.Title>Transaction saved</Toast.Title>
            </Toast>,
          )
        }
      >
        Show a confirmation
      </Button>
      <Button
        onClick={() =>
          toast.show(
            <Toast variant="success">
              <Toast.Title>Transaction archived</Toast.Title>
              <Toast.Action leadingVisual={Undo2}>Undo</Toast.Action>
            </Toast>,
          )
        }
      >
        Show with undo
      </Button>
    </>
  )
}

export function NotificationMessagingPage() {
  return (
    <DocsPage title="Notification messaging" description="How to tell people something important, at the right place and the right weight">
      <p>
        Messages give people feedback, context and news about the product. Breu has three: the <b>alert</b>, the{' '}
        <b>inline message</b> and the <b>toast</b>.
      </p>

      <DocsSection id="message-types" title="Message types">
        <p>Messages have different weights, from the heaviest to the lightest.</p>
        <DocsSubsection id="system-updates" title="System updates">
          <p>
            They come from the product, not from something the person did, like a change that affects a whole area. Use an
            alert. It cannot be dismissed until the issue is resolved, unless it only informs, and then it can stay for good.
          </p>
        </DocsSubsection>
        <DocsSubsection id="feedback" title="Feedback">
          <p>
            The result of something the person did, like sending a form or turning on a setting. It can be positive, negative
            or a warning. Use an alert, an inline message, or, for a quick confirmation, a toast. For a form, an inline
            message sits on each field, and an alert can be added at the top when several fields have errors.
          </p>
        </DocsSubsection>
        <DocsSubsection id="awareness" title="Awareness">
          <p>
            Useful information that was not caused by an action, like context or a tip about a feature. An alert in the info
            state can suggest an action, and an inline message can offer a tip.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="message-states" title="Message states">
        <p>
          A state is a color and an icon together. Breu has four. The background is the subtle tint, and the icon and the
          title use the solid color.
        </p>
        <DocsExample layout="row">
          <Label variant="info" leadingVisual={Info}>Info</Label>
          <Label variant="success" leadingVisual={CircleCheck}>Success</Label>
          <Label variant="warning" leadingVisual={TriangleAlert}>Warning</Label>
          <Label variant="danger" leadingVisual={CircleX}>Danger</Label>
        </DocsExample>
        <DocsSubsection id="visual-treatment" title="Visual treatment">
          <p>
            Each state pairs an icon with a color, to make the intent of the message clear. The size of the icon follows the
            size of the text, and the icon is never smaller than 1rem.
          </p>
          <DocsExample layout="row">
            <div className="notification-page__sample">
              <span className="notification-page__caption">Small text, 0.75rem, uses an icon of 1rem</span>
              <input
                className="notification-page__field"
                placeholder="Email address"
                aria-label="Email address"
                aria-invalid="true"
                aria-describedby="sample-email-error"
                readOnly
              />
              <div id="sample-email-error">
                <InlineMessage variant="critical" size="sm">Email address is required</InlineMessage>
              </div>
            </div>
            <div className="notification-page__sample">
              <span className="notification-page__caption">Text of 0.875rem or larger uses an icon of 1.25rem</span>
              <Banner hideTitle>
                <Banner.Title as="h3">Note</Banner.Title>
                <Banner.Description>
                  Contributions to this project should follow its contributing guidelines.
                </Banner.Description>
              </Banner>
              <Banner variant="warning" hideTitle>
                <Banner.Title as="h3">Warning</Banner.Title>
                <Banner.Description>
                  You may not create public projects by organization policy.
                </Banner.Description>
              </Banner>
            </div>
          </DocsExample>
        </DocsSubsection>
        <DocsTable
          columns={['State', 'Icon', 'Tokens', 'Use case']}
          rows={[
            ['Info', 'Info', c('--color-info'), 'Highlights something important for the current view, or offers an action.'],
            ['Warning', 'Triangle alert', c('--color-warning'), 'A potential issue, or the consequence of an action.'],
            ['Critical', 'Circle X', c('--color-danger'), 'An error happened, or an action can lose access or data. Also destructive actions.'],
            ['Success', 'Circle check', c('--color-success'), 'An action was completed.'],
          ]}
        />
        <DocsSubsection id="info" title="Info">
          <p>Use it to help someone finish a task, or to add context. For example, notes about an account, or about a setting.</p>
          <DocsExample>
            <Banner>
              <Banner.Title as="h3">Sign in with your company account</Banner.Title>
              <Banner.Description>
                Your team uses single sign-on. You will be sent to your provider.
              </Banner.Description>
            </Banner>
          </DocsExample>
        </DocsSubsection>
        <DocsSubsection id="warning" title="Warning">
          <p>
            Use it for a potential issue, a change that will have an impact soon, or the side effects of an action, like a
            cost or a change in access. It does not block the person.
          </p>
          <DocsExample>
            <Banner variant="warning">
              <Banner.Title as="h3">Budget almost at the limit</Banner.Title>
              <Banner.Description>
                Food is at 82%. 9 days left in the month.
              </Banner.Description>
            </Banner>
          </DocsExample>
        </DocsSubsection>
        <DocsSubsection id="critical" title="Critical">
          <p>
            Use it when an action failed, for the errors of a form, and to flag destructive actions, like delete or transfer.
            Say what went wrong and how to fix it.
          </p>
          <DocsExample>
            <Banner variant="critical">
              <Banner.Title as="h3">Overdue bill</Banner.Title>
              <Banner.Description>
                The credit card bill was due yesterday. Pay it to avoid a fee.
              </Banner.Description>
            </Banner>
          </DocsExample>
        </DocsSubsection>
        <DocsSubsection id="success" title="Success">
          <p>
            Use it sparingly, and only when the success is not clear from the screen. If the view already shows that it
            worked, an extra message is noise.
          </p>
          <DocsTable
            columns={['Needed', 'Not needed']}
            rows={[
              ['A copy button that shows a check, to say it copied', 'Saving an edit, when the page goes back to the view mode'],
              ['A message after creating several items, with a link to the new ones', 'Creating one item, when the person is taken to it'],
            ]}
          />
          <DocsExample>
            <Banner variant="success">
              <Banner.Title as="h3">3 transactions imported</Banner.Title>
              <Banner.Description>
                They are in your list now, under today’s date.
              </Banner.Description>
            </Banner>
          </DocsExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="components" title="Components">
        <DocsSubsection id="banner" title="Banner">
          <p>
            A block with a title and a short text. It is the heaviest message, so it goes where the person will see it: at the
            top of the page, or of the section it is about. Use the Banner component.
          </p>
        </DocsSubsection>
        <p>
          When a whole area has nothing to show, it is not a message: use a Blankslate. See{' '}
          <Link inline to="/patterns/empty-states">Empty states</Link>.
        </p>
        <DocsSubsection id="inline-message" title="Inline message">
          <p>
            One short line, next to the action or the field it is about. It is the lightest message, and the closest to the
            action.
          </p>
          <DocsExample>
            <InlineMessage variant="info">Only you can see this note.</InlineMessage>
            <InlineMessage variant="success">Account created.</InlineMessage>
            <InlineMessage variant="warning">This changes data that is already published.</InlineMessage>
            <InlineMessage variant="critical">Enter a valid email, like name@example.com.</InlineMessage>
          </DocsExample>
        </DocsSubsection>
        <DocsSubsection id="toast" title="Toast">
          <p>
            A short confirmation of something that already happened, which goes away on its own unless it has an action. Add Undo when the action
            can be reversed. The toast shows for a moment, so never use it for an error, or for anything the person has to
            read. It has a dark background, to stand out from the page.
          </p>
          <DocsExample>
            <Toast variant="success">
              <Toast.Title>Transaction archived</Toast.Title>
              <Toast.Action leadingVisual={Undo2}>Undo</Toast.Action>
            </Toast>
          </DocsExample>
          <p>
            Try them: toasts stack in the corner, pause when the pointer is over them, and the keyboard reaches them with F8.
            See the <Link inline to="/components/toast">Toast</Link> component for the rest.
          </p>
          <DocsExample layout="row">
            <ToastDemo />
          </DocsExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="placement" title="Placement">
        <p>The closer a message is to the action, the more weight it has. Put it near what it is about when you can.</p>
        <DocsSubsection id="top-of-body" title="Top of body">
          <p>
            For messages about the whole page or a whole section. It is the most common place. The alert fills the width of
            its container, with space around it, and is not flush against the header.
          </p>
          <WireframeRow>
            <Wireframe
              title="Top of body"
              size="regular"
              regions={[{ kind: 'content', children: [{ kind: 'alert', label: 'Alert' }, { kind: 'content', label: 'Page content' }] }]}
            />
          </WireframeRow>
        </DocsSubsection>
        <DocsSubsection id="inline" title="Inline">
          <p>For feedback on one action or one field. Place the inline message right below the field, or next to the button.</p>
          <WireframeRow>
            <Wireframe
              title="Inline"
              size="regular"
              regions={[
                {
                  kind: 'content',
                  children: [
                    { kind: 'field', label: 'Email address' },
                    { kind: 'message', label: 'Email address is required' },
                    { kind: 'content', label: 'Page content' },
                  ],
                },
              ]}
            />
          </WireframeRow>
        </DocsSubsection>
        <DocsSubsection id="inside-a-dialog" title="Inside a dialog">
          <p>
            Put the alert below the title of the dialog, using the full width of the content. After an action in a dialog,
            show the message inside it, instead of closing it and showing the message on the page.
          </p>
          <WireframeRow>
            <Wireframe
              title="Inside a dialog"
              size="regular"
              tall
              regions={[
                {
                  kind: 'dialog',
                  children: [
                    { kind: 'bar', label: 'Dialog title' },
                    { kind: 'alert', label: 'Alert' },
                    { kind: 'content', label: 'Options' },
                  ],
                },
              ]}
            />
          </WireframeRow>
        </DocsSubsection>
        <DocsSubsection id="placement-recommendations" title="Placement recommendations">
          <p>
            <b>Do:</b> place an alert close to where the interaction happened, like inside the dialog that has the problem.{' '}
            <b>Don't:</b> show an alert about what is inside a dialog at the top of the page.
          </p>
          <WireframeRow>
            <Wireframe
              title="Do"
              tone="do"
              size="regular"
              tall
              regions={[
                {
                  kind: 'dialog',
                  children: [
                    { kind: 'bar', label: 'Dialog title' },
                    { kind: 'alert', label: 'Alert' },
                    { kind: 'content', label: 'Options' },
                  ],
                },
              ]}
            />
            <Wireframe
              title="Don't"
              tone="dont"
              size="regular"
              tall
              regions={[
                {
                  kind: 'content',
                  children: [
                    { kind: 'alert', label: 'Alert' },
                    {
                      kind: 'dialog',
                      children: [
                        { kind: 'bar', label: 'Dialog title' },
                        { kind: 'content', label: 'Options' },
                      ],
                    },
                  ],
                },
              ]}
            />
          </WireframeRow>
          <p>
            <b>Do:</b> use an inline message under the Create button, for an immediate answer to an action. <b>Don't:</b>{' '}
            put the same message as an alert above the form, far from the button, when there is room near it.
          </p>
          <WireframeRow>
            <Wireframe
              title="Do"
              tone="do"
              size="regular"
              regions={[
                {
                  kind: 'content',
                  children: [
                    { kind: 'field', label: 'Title' },
                    { kind: 'bar', label: 'Create' },
                    { kind: 'message', label: 'Account created' },
                  ],
                },
              ]}
            />
            <Wireframe
              title="Don't"
              tone="dont"
              size="regular"
              regions={[
                {
                  kind: 'content',
                  children: [
                    { kind: 'alert', label: 'Account created' },
                    { kind: 'field', label: 'Title' },
                    { kind: 'bar', label: 'Create' },
                  ],
                },
              ]}
            />
          </WireframeRow>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="choosing-a-type" title="Choosing a message type">
        <DocsSubsection id="success-messaging" title="Success messaging">
          <p>
            If the success is clear on the page, no extra message is needed. Screen reader users still have to be told.
          </p>
          <DocsTable
            columns={['If…', 'Use']}
            rows={[
              ['It is not a save or a send, and the success is not clear', 'An alert or an inline message in a logical place, with a link to anything new'],
              ['It saves or sends, the page changes, and the URL does not show it worked', 'An alert'],
              ['It saves or sends, and the person stays on the page', 'An inline message near the button'],
              ['It is a quick action that can be undone, and the page does not show it', 'A toast, with Undo'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="error-messaging" title="Error messaging">
          <p>Start with whether you know what went wrong.</p>
          <DocsTable
            columns={['If…', 'Use']}
            rows={[
              ['You know, and it is a form or text field', 'An inline message on the field, and an alert on top when several fields fail'],
              ['You know, from a choice in a dialog, and the action is quick', 'Keep the dialog open, with an alert at its top'],
              ['You know, and the action is long, so the person may leave', 'An alert that shows progress and is replaced by the result'],
              ['You do not know, and the error is not from the person, and it is crucial', 'An alert at the top of the page'],
              ['You do not know, and the person did it, and it is crucial to the main task', 'A modal dialog that says how to fix it'],
              ['You do not know, and it is not crucial', 'An alert or an inline message near the related part'],
            ]}
          />
          <p>If the error is obvious, a vague message adds nothing, but screen reader users must still be told.</p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility and writing">
        <DocsSubsection id="announcing" title="Announcing messages">
          <p>
            A message that appears after an action must be announced. Danger messages use {c('role="alert"')}, which
            interrupts. The others use {c('role="status"')}, which waits for a pause. The toast is a status too, and it must
            never be the only way to learn about an error.
          </p>
        </DocsSubsection>
        <DocsSubsection id="color-and-icon" title="Color and icon">
          <p>
            A state is never color alone: it has an icon and a text. Icons are at least 1rem, which is the smallest size in
            the icon scale.
          </p>
        </DocsSubsection>
        <DocsSubsection id="writing" title="Writing">
          <ul>
            <li>Short, direct sentences. A title has no period at the end.</li>
            <li>An error says how to fix it: "Enter a valid email", not "Invalid input".</li>
            <li>A button says what it does, with a verb: "Save budget", not "OK".</li>
          </ul>
        </DocsSubsection>
      </DocsSection>
    </DocsPage>
  )
}
