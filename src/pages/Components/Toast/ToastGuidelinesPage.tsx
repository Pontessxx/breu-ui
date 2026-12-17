import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { Toast } from '../../../components/molecules/Toast/Toast.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function ToastGuidelinesPage() {
  return (
    <ComponentPage
      name="Toast"
      slug="toast"
      description="A toast is a brief message that floats in a corner of the screen to confirm something that happened"
      status="Experimental"
      source="src/components/molecules/Toast"
      storybookId="molecules-toast"
    >
      <p>Use a toast as little as you can. It is easy to miss: it is far from where people were looking, and it leaves.</p>

      <DocsSection id="when" title="Choose the right message">
        <ul>
          <li><b>The result is already visible</b> on the screen: show no message.</li>
          <li><b>A short confirmation</b> of something not visible, maybe with Undo: Toast.</li>
          <li><b>An error in a field or an action:</b> {c('InlineMessage')}, next to it.</li>
          <li><b>Something about the page</b> that people must read: {c('Banner')}.</li>
          <li><b>A decision before going on:</b> {c('ConfirmationDialog')}.</li>
        </ul>
      </DocsSection>

      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li><b>Mark</b>: the icon of the state.</li>
          <li><b>Title</b> (required): what happened, in a few words.</li>
          <li><b>Description</b> (optional): which thing it happened to.</li>
          <li><b>Action</b> (optional): one, usually Undo.</li>
          <li><b>Dismiss button</b>: when there is no action.</li>
          <li><b>Bar at the bottom</b> (optional): the progress of a task, or the time left.</li>
        </ul>
      </DocsSection>

      <DocsSection id="writing" title="Writing">
        <DoDont
          do="Say what happened, with the name of the thing."
          dont="Do not use vague words or long sentences."
          doSample={
            <Toast variant="success">
              <Toast.Title>Job archived</Toast.Title>
            </Toast>
          }
          dontSample={
            <Toast variant="success">
              <Toast.Title>Success! Your operation was completed successfully.</Toast.Title>
            </Toast>
          }
        />
      </DocsSection>

      <DocsSection id="actions" title="Actions">
        <p>
          The same action must also exist somewhere else on the screen. A toast can be closed or missed, and it cannot be
          the only way to do something.
        </p>
      </DocsSection>

      <DocsSection id="errors" title="Errors">
        <p>
          Do not use a toast for an error people have to fix. {c('critical')} is for a failure of something running in the
          background, and it stays until closed.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
