import { Undo2 } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Checkbox } from '../../../components/atoms/Checkbox/Checkbox.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { TextInput } from '../../../components/atoms/TextInput/TextInput.tsx'
import { Banner } from '../../../components/molecules/Banner/Banner.tsx'
import { DocsExample } from '../../../components/molecules/DocsExample/DocsExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { InlineMessage } from '../../../components/molecules/InlineMessage/InlineMessage.tsx'
import { SegmentedControl } from '../../../components/molecules/SegmentedControl/SegmentedControl.tsx'
import { ToggleSwitch } from '../../../components/atoms/ToggleSwitch/ToggleSwitch.tsx'
import { ShowcaseItem } from '../../../components/molecules/ShowcaseItem/ShowcaseItem.tsx'
import { Toast } from '../../../components/molecules/Toast/Toast.tsx'
import { useToast } from '../../../components/molecules/Toast/useToast.ts'
import { Wireframe, WireframeRow } from '../../../components/molecules/Wireframe/Wireframe.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'
import './SavingPage.scss'

const c = (text: string) => <Code size="md">{text}</Code>

type ButtonProps = { children: string; kind: 'primary' | 'secondary' | 'disabled' }

/** Um botão de verdade, só que fora da ordem de foco: é uma amostra do que se faz e do que não se faz. */
function SampleButton({ children, kind }: ButtonProps) {
  return (
    <Button variant={kind === 'primary' ? 'primary' : 'secondary'} disabled={kind === 'disabled'} tabIndex={-1}>
      {children}
    </Button>
  )
}

/** Salvar de verdade: o botão carrega, termina e um toast confirma. */
function SaveDemo() {
  const toast = useToast()
  const [saving, setSaving] = useState(false)
  const save = () => {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      toast.show(
        <Toast variant="success">
          <Toast.Title>Profile saved</Toast.Title>
        </Toast>,
      )
    }, 1200)
  }
  return (
    <Button variant="primary" loading={saving} loadingAnnouncement="Saving profile" onClick={save}>
      {saving ? 'Saving…' : 'Save profile'}
    </Button>
  )
}

/** Uma mudança arriscada: depois de salva, o toast oferece desfazer. */
function ArchiveDemo() {
  const toast = useToast()
  const [archived, setArchived] = useState(false)
  const archive = () => {
    setArchived(true)
    toast.show(
      <Toast variant="success">
        <Toast.Title>Budget archived</Toast.Title>
        <Toast.Action leadingVisual={Undo2} onClick={() => setArchived(false)}>
          Undo
        </Toast.Action>
      </Toast>,
    )
  }
  return (
    <Button onClick={archive} disabled={archived}>
      {archived ? 'Budget archived' : 'Archive budget'}
    </Button>
  )
}

export function SavingPage() {
  return (
    <DocsPage title="Saving" description="How people store and update content and settings, and know that it worked">
      <p>
        A change has to show up accurately, quickly and in a way that is easy to see. The way it saves should build
        confidence. There are two ways to save: <b>explicit</b>, with a button, and <b>automatic</b>, as the person
        makes the change.
      </p>
      <Banner>
        <Banner.Title as="h2">Based on Primer, not yet in the design system</Banner.Title>
        <Banner.Description>
          Breu has not decided its rules for saving yet. The rules on this page come from the Primer pattern and from what
          Breu already decided for forms and buttons. They need to be confirmed.
        </Banner.Description>
      </Banner>

      <DocsSection id="explicit-saving" title="Explicit saving">
        <p>
          Start with explicit saving when you design a form. The form saves when the person presses the submit button, or
          Enter inside a field.
        </p>
        <DocsExample layout="row">
          <div className="saving-page__form">
            <TextInput aria-label="Display name" defaultValue="Ana Souza" />
            <TextInput aria-label="Bio" placeholder="Bio" />
            <div className="saving-page__actions">
              <SampleButton kind="primary">Save public profile</SampleButton>
            </div>
          </div>
        </DocsExample>
        <p>
          Never mix explicit and automatic saving in the same form, and avoid mixing them in a page with several forms. A
          profile photo inside the “Public profile” form, for example, only saves when the whole form is sent.
        </p>
        <p>
          If the save fails, keep the data in the form and tell the person what happened. Never clear the fields.
        </p>
        <DocsExample layout="row">
          <ShowcaseItem title="Do" tone="do" caption="Put an auto-saving control in its own section.">
            <WireframeRow>
              <Wireframe
                title="Separate sections"
                size="narrow"
                regions={[
                  {
                    kind: 'content',
                    children: [
                      { kind: 'field', label: 'Name' },
                      { kind: 'bar', label: 'Save' },
                      { kind: 'content', label: 'Auto-saving menu' },
                    ],
                  },
                ]}
              />
            </WireframeRow>
          </ShowcaseItem>
          <ShowcaseItem title="Don’t" tone="dont" caption="Do not put an auto-saving control inside an explicit form.">
            <WireframeRow>
              <Wireframe
                title="Mixed in one form"
                size="narrow"
                regions={[
                  {
                    kind: 'content',
                    children: [
                      { kind: 'field', label: 'Name' },
                      { kind: 'content', label: 'Auto-saving menu' },
                      { kind: 'bar', label: 'Save' },
                    ],
                  },
                ]}
              />
            </WireframeRow>
          </ShowcaseItem>
        </DocsExample>

        <DocsSubsection id="unsaved-changes" title="Unsaved changes">
          <p>
            If the person tries to leave a form with unsaved changes, you can warn them with the {c('beforeunload')}{' '}
            event. Browsers do not allow a custom text, so the message is the generic “Leave site?” one.
          </p>
        </DocsSubsection>

        <DocsSubsection id="declarative-controls" title="Declarative controls">
          <p>These controls always save explicitly, never automatically:</p>
          <ul>
            <li>
              <b>Text fields.</b> People expect to submit. A sensitive value, like a password, could be saved by accident.
            </li>
            <li>
              <b>Checkbox groups.</b> It is not clear whether they are saved, and an accidental click would submit.
            </li>
            <li>
              <b>Radio groups.</b> People who use a screen reader cannot read the options without selecting them.
            </li>
            <li>
              <b>Select.</b> Arrow keys can select an option while the control is only focused.
            </li>
          </ul>
          <DocsExample layout="row">
            <div className="saving-page__form">
              <Checkbox defaultChecked>Email me about new comments</Checkbox>
              <Checkbox>Email me about new followers</Checkbox>
              <div className="saving-page__actions">
                <SampleButton kind="primary">Save preferences</SampleButton>
              </div>
            </div>
          </DocsExample>
        </DocsSubsection>

        <DocsSubsection id="calls-to-action" title="Calls to action">
          <p>
            When changes are not saved automatically, buttons submit or cancel them. Use a clear verb: “Save public
            profile”, not “Done”. Keep it short, and add the name of the item when the target is not obvious.
          </p>
          <DocsExample layout="row">
            <ShowcaseItem title="Do" tone="do" caption="A verb and the thing being saved.">
              <SampleButton kind="primary">Save public profile</SampleButton>
            </ShowcaseItem>
            <ShowcaseItem title="Don’t" tone="dont" caption="Vague. It does not say what will happen.">
              <SampleButton kind="primary">Done</SampleButton>
            </ShowcaseItem>
          </DocsExample>

          <h4>Appearance</h4>
          <p>
            The button that saves everything on the page is primary. The one that saves a single section is secondary. When
            there is a cancel button next to it, save is primary and cancel is secondary.
          </p>
          <DocsExample layout="row">
            <div className="saving-page__form">
              <div className="saving-page__actions">
                <SampleButton kind="primary">Save changes</SampleButton>
                <SampleButton kind="secondary">Cancel</SampleButton>
              </div>
            </div>
          </DocsExample>

          <h4>State</h4>
          <p>
            Never disable or hide the save button, even if the form is invalid or has no changes. A disabled button cannot
            be reached with Tab, and its low contrast is hard to read. Let the person send it, and show the errors.
          </p>
          <DocsExample layout="row">
            <ShowcaseItem title="Do" tone="do" caption="Always enabled.">
              <SampleButton kind="primary">Save public profile</SampleButton>
            </ShowcaseItem>
            <ShowcaseItem title="Don’t" tone="dont" caption="Disabled until the form is valid.">
              <SampleButton kind="disabled">Save public profile</SampleButton>
            </ShowcaseItem>
          </DocsExample>

          <h4>Placement</h4>
          <p>
            Put the button where it is easy to find and reach. Use one save button per page. If every field saves
            automatically, show no save button, because people could not tell when the data is saved. Several buttons with
            the same label confuse people who use a screen reader or voice control.
          </p>
          <DocsExample layout="row">
            <ShowcaseItem title="Do" tone="do" caption="One save button at the bottom of the form.">
              <WireframeRow>
                <Wireframe
                  title="One button"
                  size="narrow"
                  regions={[
                    {
                      kind: 'content',
                      children: [
                        { kind: 'field', label: 'Name' },
                        { kind: 'field', label: 'Bio' },
                        { kind: 'bar', label: 'Save' },
                      ],
                    },
                  ]}
                />
              </WireframeRow>
            </ShowcaseItem>
            <ShowcaseItem title="Don’t" tone="dont" caption="A save button in each section.">
              <WireframeRow>
                <Wireframe
                  title="One per section"
                  size="narrow"
                  regions={[
                    {
                      kind: 'content',
                      children: [
                        { kind: 'field', label: 'Name' },
                        { kind: 'bar', label: 'Save' },
                        { kind: 'field', label: 'Bio' },
                        { kind: 'bar', label: 'Save' },
                      ],
                    },
                  ]}
                />
              </WireframeRow>
            </ShowcaseItem>
          </DocsExample>

          <h4>Bottom left (default)</h4>
          <p>Submit at the bottom left, and cancel to its right. Labels and fields read from top to bottom, aligned left.</p>
          <h4>Bottom right (dialogs)</h4>
          <p>In a dialog, submit goes at the bottom right and cancel to its left.</p>
          <DocsExample layout="row">
            <div className="saving-page__dialog">
              <p className="saving-page__title">Add SSH key</p>
              <TextInput aria-label="Key" placeholder="Paste your key" />
              <div className="saving-page__actions saving-page__actions--end">
                <SampleButton kind="secondary">Cancel</SampleButton>
                <SampleButton kind="primary">Add key</SampleButton>
              </div>
            </div>
          </DocsExample>
          <h4>Next to an inline edit</h4>
          <p>
            When the person edits something in place, like a title, put the buttons very close to the field, so that they
            look connected.
          </p>
          <DocsExample layout="row">
            <div className="saving-page__form">
              <TextInput aria-label="Title" defaultValue="Fix the loading state of the table" />
              <div className="saving-page__actions">
                <SampleButton kind="primary">Save</SampleButton>
                <SampleButton kind="secondary">Cancel</SampleButton>
              </div>
            </div>
          </DocsExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="automatic-saving" title="Automatic saving">
        <p>
          The change is applied as it is made. Use it when people expect an instant result. An auto-saved control needs a
          clear sign that it saved, and the sign must not look like validation.
        </p>
        <DocsSubsection id="imperative-controls" title="Imperative controls">
          <p>
            Use automatic saving for controls that act like a physical switch: a switch (like a light), a segmented control
            (like tabs, one choice at a time), and a single-choice dropdown that is not a native select and not part of an
            explicit form.
          </p>
          <DocsExample layout="row">
            <div className="saving-page__row">
              <ToggleSwitch defaultChecked>Payment reminders</ToggleSwitch>
            </div>
            <div className="saving-page__row">
              <span>Notifications</span>
              <SegmentedControl aria-label="Notifications"><SegmentedControl.Button>All</SegmentedControl.Button><SegmentedControl.Button>Mentions</SegmentedControl.Button><SegmentedControl.Button>Off</SegmentedControl.Button></SegmentedControl>
            </div>
          </DocsExample>
        </DocsSubsection>
        <DocsSubsection id="dropdown-accessibility" title="Dropdown accessibility">
          <p>
            A semantic menu only has options to pick, and no save button. Once you add search, filters or tabs, treat it as a
            dialog, with submit and cancel buttons.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="feedback" title="Feedback">
        <p>
          If the result of the change is not obvious in the viewport, confirm it. Use an inline message when the page does
          not refresh or redirect. Use an alert when it does. A toast is good for a quick confirmation that can be undone.
        </p>
        <DocsExample layout="row">
          <ShowcaseItem title="Inline message" caption="No refresh or redirect.">
            <InlineMessage variant="success">Profile saved</InlineMessage>
          </ShowcaseItem>
          <ShowcaseItem title="Toast" caption="A quick confirmation.">
            <Toast variant="success">
              <Toast.Title>Profile saved</Toast.Title>
            </Toast>
          </ShowcaseItem>
        </DocsExample>
        <p>Try it: the button loads, and the toast confirms.</p>
        <DocsExample>
          <SaveDemo />
        </DocsExample>
      </DocsSection>

      <DocsSection id="error-forgiveness" title="Error forgiveness">
        <p>
          Ask for confirmation before sending a form with destructive effects, like deleting a project. For risky changes,
          offer to undo after saving.
        </p>
        <DocsExample>
          <ArchiveDemo />
        </DocsExample>
      </DocsSection>

      <DocsSection id="redirecting" title="Redirecting">
        <p>
          After creating something, like a project or a team, you can take the person to the new item. When the operation
          is slow, keep them on a waiting page that shows the progress and says that their settings are not lost. See the
          Loading pattern.
        </p>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>Use explicit saving for declarative controls, so keyboard and screen reader users keep control.</li>
          <li>One save button per page, with a label that is unique.</li>
          <li>Keep the save button focusable. Do not disable it.</li>
          <li>The toast uses {c('role="status"')}, so the confirmation is announced without taking focus.</li>
          <li>Menus with only options have no save button. With search or filters, treat them as a dialog.</li>
        </ul>
      </DocsSection>
    </DocsPage>
  )
}
