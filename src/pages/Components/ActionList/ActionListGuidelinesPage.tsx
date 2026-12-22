import { Code } from '../../../components/atoms/Code/Code.tsx'
import { ActionList } from '../../../components/molecules/ActionList/ActionList.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const box = { width: '100%', maxWidth: '14rem' } as const

export function ActionListGuidelinesPage() {
  return (
    <ComponentPage
      name="ActionList"
      slug="actionlist"
      description="ActionList is a list of actions or choices, with icons, descriptions and groups"
      status="Ready"
      source="src/components/molecules/ActionList"
      storybookId="molecules-actionlist"
    >
      <DocsSection id="anatomy" title="Anatomy">
        <DocsTable
          columns={['Part', 'Description']}
          rows={[
            ['Item', 'One action or choice. It is a button.'],
            ['Leading visual', 'Optional. An icon that helps to find the item.'],
            ['Label', 'The text of the item. It says what happens.'],
            ['Description', 'Optional. A short explanation, next to the text or below it.'],
            ['Trailing visual', 'Optional. A shortcut or an icon at the end of the row.'],
            ['Check', 'Shown on a chosen item, in a list with selectionVariant.'],
            ['Group and heading', 'Optional. A set of items with a title.'],
            ['Divider', 'Optional. A line between two sets.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="when" title="When to use it">
        <ul>
          <li>As the content of a floating surface: the {c('ActionMenu')} and the {c('…')} menus of other components use it.</li>
          <li>For a short list of actions that are all available at once.</li>
          <li>For a list of links that leads to pages, use a {c('NavList')}. It marks the current page, and an ActionList does not.</li>
          <li>For a long list of items to browse, like transactions, use a {c('Table')} or a list of your own.</li>
        </ul>
      </DocsSection>

      <DocsSection id="content" title="Content">
        <ul>
          <li><b>Start with a verb</b> for an action: “Export statement”, not “Statement”.</li>
          <li><b>Keep the text short.</b> Put the detail in a description, not in the label.</li>
          <li><b>Put the most used items first,</b> and the destructive one last.</li>
          <li><b>Use icons on all the items or on none.</b> An icon never replaces the text.</li>
        </ul>
        <DoDont
          do="Start with a verb and say what happens."
          dont="Do not use a vague name that does not say what happens."
          doSample={
            <div style={box}>
              <ActionList>
                <ActionList.Item>Export statement</ActionList.Item>
              </ActionList>
            </div>
          }
          dontSample={
            <div style={box}>
              <ActionList>
                <ActionList.Item>Statement</ActionList.Item>
              </ActionList>
            </div>
          }
        />
      </DocsSection>

      <DocsSection id="structure" title="Structure">
        <DocsSubsection id="groups" title="Groups and dividers">
          <p>
            Use a group when the set needs a name, so people know what the items are before they read them. Use a divider
            when the sets are clear without a name, or to set the destructive item apart. Do not use both for the same
            boundary.
          </p>
        </DocsSubsection>
        <DocsSubsection id="length" title="Length">
          <p>
            Keep the list short, up to about seven items. If it grows, group it, or move part of the choices to another
            place. A long list needs search: use an {c('Autocomplete')}.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="states" title="Disabled and unavailable">
        <p>
          Prefer {c('inactiveText')} to {c('disabled')} when people need to know why. “Unavailable during maintenance” helps
          more than a dimmed item. Both stay focusable, so keyboard users find them.
        </p>
        <DoDont
          do="Say why the item cannot be used."
          dont="Do not dim an item and leave people guessing."
          doSample={
            <div style={box}>
              <ActionList>
                <ActionList.Item inactiveText="Needs an approved account">Pay a bill</ActionList.Item>
              </ActionList>
            </div>
          }
          dontSample={
            <div style={box}>
              <ActionList>
                <ActionList.Item disabled>Pay a bill</ActionList.Item>
              </ActionList>
            </div>
          }
        />
      </DocsSection>
    </ComponentPage>
  )
}
