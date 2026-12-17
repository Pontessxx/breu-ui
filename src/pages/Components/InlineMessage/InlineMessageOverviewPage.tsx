import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { InlineMessage } from '../../../components/molecules/InlineMessage/InlineMessage.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { InlineMessage } from './components/molecules/InlineMessage/InlineMessage.tsx'"
const stack = { display: 'grid', gap: '0.75rem', justifyItems: 'start' } as const

export function InlineMessageOverviewPage() {
  return (
    <ComponentPage
      name="InlineMessage"
      slug="inlinemessage"
      description="InlineMessage is used to inform the user about the result of an action within the content"
      status="Experimental"
      source="src/components/molecules/InlineMessage"
      storybookId="molecules-inlinemessage"
    >
      <p>
        InlineMessage tells people the result of something they did, close to where they did it: under a field, next to a
        button, inside a table. For a message about the whole page or a section, use a {c('Banner')}.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>Say the {c('variant')} and write one short line.</p>
          <CodeExample
            imports={[IMPORT]}
            name="DefaultInlineMessage"
            code={`<InlineMessage variant="success">Application created.</InlineMessage>`}
          >
            <InlineMessage variant="success">Application created.</InlineMessage>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="variants" title="Variants">
          <p>The variant gives the color and the icon.</p>
          <CodeExample
            imports={[IMPORT]}
            name="InlineMessageVariants"
            code={`<InlineMessage variant="critical">Could not save the job.</InlineMessage>
<InlineMessage variant="warning">This changes published data.</InlineMessage>
<InlineMessage variant="success">Application created.</InlineMessage>
<InlineMessage variant="unavailable">Salary data could not be loaded.</InlineMessage>
<InlineMessage variant="info">Only you can see this note.</InlineMessage>`}
          >
            <div style={stack}>
              <InlineMessage variant="critical">Could not save the job.</InlineMessage>
              <InlineMessage variant="warning">This changes published data.</InlineMessage>
              <InlineMessage variant="success">Application created.</InlineMessage>
              <InlineMessage variant="unavailable">Salary data could not be loaded.</InlineMessage>
              <InlineMessage variant="info">Only you can see this note.</InlineMessage>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="size" title="Size">
          <p>
            {c('md')} is the default. Use {c('sm')} where space is dense. Field validation in {c('FormControl')} uses
            it.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="InlineMessageSizes"
            code={`<InlineMessage variant="critical">A medium message</InlineMessage>
<InlineMessage variant="critical" size="sm">A small message</InlineMessage>`}
          >
            <div style={stack}>
              <InlineMessage variant="critical">A medium message</InlineMessage>
              <InlineMessage variant="critical" size="sm">A small message</InlineMessage>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('variant'), c("'critical' | 'warning' | 'success' | 'unavailable' | 'info'"), 'Required', 'Color and icon.'],
            [c('size'), c("'sm' | 'md'"), c('md'), 'Text and icon size.'],
            [c('leadingVisual'), c('Icon component'), 'Variant icon', 'Another icon. Decorative.'],
            [c('children'), c('ReactNode'), 'Required', 'The message.'],
            [c('role'), c('string'), 'alert or status', 'alert for critical, status for the others.'],
            ['…', 'Attributes of a div', '–', 'Passed to the element.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="differences" title="Differences from Primer">
        <p>
          Breu adds the {c('info')} variant, which the design system already had for neutral notes. {c('leadingVisual')} takes
          an icon component, not an element. The role is set by the component.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
