import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { InlineMessage } from '../../../components/molecules/InlineMessage/InlineMessage.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

export function InlineMessageGuidelinesPage() {
  return (
    <ComponentPage
      name="InlineMessage"
      slug="inlinemessage"
      description="InlineMessage is used to inform the user about the result of an action within the content"
      status="Experimental"
      source="src/components/molecules/InlineMessage"
      storybookId="molecules-inlinemessage"
    >
      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li><b>Put it next to the action or the field.</b> Under the input, beside the button, in the table cell.</li>
          <li><b>One short line.</b> Say what happened and, for an error, what to do.</li>
          <li><b>Do not repeat what the screen shows.</b> If the result is visible, no success message is needed.</li>
        </ul>
        <DoDont
          do="Say what went wrong and how to fix it."
          dont="Do not show an error that helps no one."
          doSample={<InlineMessage variant="critical">Could not save. Check your connection and try again.</InlineMessage>}
          dontSample={<InlineMessage variant="critical">Something went wrong.</InlineMessage>}
        />
      </DocsSection>

      <DocsSection id="variants" title="Variants">
        <DocsTable
          columns={['Variant', 'Use it for']}
          rows={[
            ['critical', 'A failed action, or a form validation error.'],
            ['warning', 'A potential problem: a risky setting, an unstable connection.'],
            ['success', 'A finished action, like saved settings.'],
            ['unavailable', 'A part of the screen that could not load, like missing table data.'],
            ['info', 'A neutral note about the thing beside it.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="size-and-choice" title="Size, and when to use something else">
        <ul>
          <li>Choose the size that fits the place. If both fit, use md.</li>
          <li>For a whole page or section, or when there is an action to take, use a Banner.</li>
          <li>For a question that must be answered, use a ConfirmationDialog.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
