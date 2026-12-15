import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Textarea } from '../../../components/atoms/Textarea/Textarea.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { FormControl } from '../../../components/molecules/FormControl/FormControl.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const frame = { width: '100%', maxWidth: '20rem' }

export function TextareaGuidelinesPage() {
  return (
    <ComponentPage
      name="Textarea"
      slug="textarea"
      description="Textarea is used to set a value that is multiple lines of text"
      status="Ready"
      source="src/components/atoms/Textarea"
      storybookId="atoms-textarea"
    >
      <p>Use a Textarea for free text of more than one line, like a bio, a comment or a description. For one line, use a TextInput.</p>

      <DocsSection id="anatomy" title="Anatomy">
        <DocsTable
          columns={['Part', 'Required', 'Description']}
          rows={[
            ['Label', 'Yes', 'The title of the field, as short as possible. It can be hidden in rare cases, but it must always exist for assistive technology.'],
            ['Required indicator', 'If required', 'An asterisk. Show it on every required field, even when all of them are.'],
            ['Input', 'Yes', 'The box that takes free text.'],
            ['Caption', 'No', 'Short context or instructions. It can show together with a validation message, or be left out when it repeats the label.'],
            ['Counter', 'No', 'Only with characterLimit: how many characters are left, under the box.'],
            ['Validation message', 'No', 'One message that helps people finish the task, most often to say why the value is not valid.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="resizing" title="Resizing">
        <p>
          The Primer guidelines for this part were not available when this page was written, so these rules are Breu's own.
        </p>
        <DocsSubsection id="default-resize" title="Let people resize it vertically">
          <p>
            The default is {c('vertical')}: people can drag the corner to see more lines, and the width stays with the layout.
            Horizontal resizing breaks the layout and is almost never useful, so {c('both')} and {c('horizontal')} exist but are
            rare.
          </p>
        </DocsSubsection>
        <DocsSubsection id="no-resize" title="When to turn it off">
          <p>
            Use {c('resize="none"')} when the box sits in a tight layout, like a table cell or a side panel, where a taller box
            would push the content. Make sure the {c('rows')} fit the text people usually write.
          </p>
        </DocsSubsection>
        <DocsSubsection id="auto-size" title="Auto size for short, growing text">
          <p>
            Use {c('autoSize')} for a comment box, where people start with a line and the text grows. Always set a {c('maxHeight')}.
            For a long text, like an article, use a fixed height and let people resize.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="content" title="Content">
        <DocsSubsection id="label" title="Label and caption">
          <DoDont
            do="Name the field, and put the instruction in a caption."
            dont="Do not use the placeholder as the label. It disappears when people type."
            doSample={
              <div style={frame}>
                <FormControl>
                  <FormControl.Label>Bio</FormControl.Label>
                  <Textarea />
                  <FormControl.Caption>Tell people what you work on.</FormControl.Caption>
                </FormControl>
              </div>
            }
            dontSample={
              <div style={frame}>
                <Textarea placeholder="Bio: tell people what you work on." aria-label="Bio" />
              </div>
            }
          />
        </DocsSubsection>
        <DocsSubsection id="limit" title="Character limit">
          <DoDont
            do="Show the limit before people reach it, and say what is left."
            dont="Do not hide the limit and show an error only after sending."
            doSample={
              <div style={frame}>
                <FormControl>
                  <FormControl.Label>Bio</FormControl.Label>
                  <Textarea characterLimit={40} defaultValue="A short bio for the profile page" />
                </FormControl>
              </div>
            }
            dontSample={
              <div style={frame}>
                <FormControl>
                  <FormControl.Label>Bio</FormControl.Label>
                  <Textarea defaultValue="A short bio for the profile page" />
                  <FormControl.Validation variant="danger">The bio is too long.</FormControl.Validation>
                </FormControl>
              </div>
            }
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="validation" title="Validation">
        <ul>
          <li>Say what is wrong and how to fix it, in one message under the box.</li>
          <li>Validate when people leave the field or send the form, not on every key.</li>
          <li>Never rely on the color of the border alone. The message is what explains it.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
