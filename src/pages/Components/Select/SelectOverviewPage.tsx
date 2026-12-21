import { Car, Heart, House, Music, ShoppingCart } from 'lucide-react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Select } from '../../../components/atoms/Select/Select.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { FormControl } from '../../../components/molecules/FormControl/FormControl.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const SELECT = "import { Select } from './components/atoms/Select/Select.tsx'"
const FORM_CONTROL = "import { FormControl } from './components/molecules/FormControl/FormControl.tsx'"

const choices = ['one', 'two', 'three', 'four', 'five', 'six']
// Reserva espaço para a lista abrir, com o campo no meio do quadro.
const frame = { minHeight: '15rem', width: '100%', maxWidth: '20rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' } as const

export function SelectOverviewPage() {
  return (
    <ComponentPage
      name="Select"
      slug="select"
      description="Select is for choosing a single option from a dropdown list of predefined choices"
      status="Ready"
      source="src/components/atoms/Select"
      storybookId="atoms-select"
    >
      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Compose the list with {c('Select.Option')}. Each option has a {c('value')}, which is what a form sends, and the
            text, which is what people see. Put the Select in a {c('FormControl')}, so it has a visible label.
          </p>
          <CodeExample
            imports={[SELECT, FORM_CONTROL]}
            name="DefaultSelect"
            code={`<FormControl>
  <FormControl.Label>Choice</FormControl.Label>
  <Select block defaultValue="one">
    <Select.Option value="one">Choice one</Select.Option>
    <Select.Option value="two">Choice two</Select.Option>
    <Select.Option value="three">Choice three</Select.Option>
  </Select>
</FormControl>`}
          >
            <div style={frame}>
              <FormControl>
                <FormControl.Label>Choice</FormControl.Label>
                <Select block defaultValue="one">
                  {choices.slice(0, 3).map((n) => (
                    <Select.Option key={n} value={n}>{`Choice ${n}`}</Select.Option>
                  ))}
                </Select>
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="sizes" title="Custom size">
          <p>
            {c('controlSize')} follows the scale of the other controls: sm, md, lg and xl. Use a smaller size where space is
            tight, and a larger one in open areas.
          </p>
          <CodeExample
            imports={[SELECT]}
            name="SelectSizes"
            code={`<Select aria-label="Small" controlSize="sm" defaultValue="one">…</Select>
<Select aria-label="Medium" defaultValue="one">…</Select>
<Select aria-label="Large" controlSize="lg" defaultValue="one">…</Select>
<Select aria-label="Extra large" controlSize="xl" defaultValue="one">…</Select>`}
          >
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
              {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
                <Select key={size} aria-label={size} controlSize={size} defaultValue="one">
                  <Select.Option value="one">{`Size ${size}`}</Select.Option>
                </Select>
              ))}
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="with-caption" title="With a caption">
          <p>
            A {c('FormControl.Caption')} adds context about the options. The Select gets the {c('aria-describedby')} by
            itself.
          </p>
          <CodeExample
            imports={[SELECT, FORM_CONTROL]}
            name="SelectWithCaption"
            code={`<FormControl>
  <FormControl.Label>Choice</FormControl.Label>
  <Select block defaultValue="one">…</Select>
  <FormControl.Caption>This is a caption</FormControl.Caption>
</FormControl>`}
          >
            <div style={frame}>
              <FormControl>
                <FormControl.Label>Choice</FormControl.Label>
                <Select block defaultValue="one">
                  <Select.Option value="one">Choice one</Select.Option>
                </Select>
                <FormControl.Caption>This is a caption</FormControl.Caption>
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="with-placeholder" title="With a placeholder">
          <p>
            {c('placeholder')} shows while nothing is chosen. It does not replace the label, and it is not an option. Use it
            sparingly, never for information people need.
          </p>
          <CodeExample
            imports={[SELECT, FORM_CONTROL]}
            name="SelectWithPlaceholder"
            code={`<FormControl>
  <FormControl.Label>Choice</FormControl.Label>
  <Select block placeholder="No choice selected">…</Select>
</FormControl>`}
          >
            <div style={frame}>
              <FormControl>
                <FormControl.Label>Choice</FormControl.Label>
                <Select block placeholder="No choice selected">
                  {choices.slice(0, 3).map((n) => (
                    <Select.Option key={n} value={n}>{`Choice ${n}`}</Select.Option>
                  ))}
                </Select>
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="option-groups" title="With option groups">
          <p>
            {c('Select.OptGroup')} puts a title over a set of options. {c('disabled')} on a group turns off all its options.
          </p>
          <CodeExample
            imports={[SELECT, FORM_CONTROL]}
            name="SelectWithGroups"
            code={`<FormControl>
  <FormControl.Label>Choice</FormControl.Label>
  <Select block defaultValue="one">
    <Select.OptGroup label="Group one">
      <Select.Option value="one">Choice one</Select.Option>
      <Select.Option value="two">Choice two</Select.Option>
    </Select.OptGroup>
    <Select.OptGroup label="Group two" disabled>
      <Select.Option value="three">Choice three</Select.Option>
      <Select.Option value="four">Choice four</Select.Option>
    </Select.OptGroup>
  </Select>
</FormControl>`}
          >
            <div style={frame}>
              <FormControl>
                <FormControl.Label>Choice</FormControl.Label>
                <Select block defaultValue="one">
                  <Select.OptGroup label="Group one">
                    <Select.Option value="one">Choice one</Select.Option>
                    <Select.Option value="two">Choice two</Select.Option>
                  </Select.OptGroup>
                  <Select.OptGroup label="Group two" disabled>
                    <Select.Option value="three">Choice three</Select.Option>
                    <Select.Option value="four">Choice four</Select.Option>
                  </Select.OptGroup>
                </Select>
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="disabled-option" title="With a disabled option">
          <p>
            A disabled option is shown dimmed, cannot be chosen, and the arrow keys skip it. Say why in a caption when the
            reason is not obvious.
          </p>
          <CodeExample
            imports={[SELECT]}
            name="SelectDisabledOption"
            code={`<Select block aria-label="Plan" defaultValue="free">
  <Select.Option value="free">Free</Select.Option>
  <Select.Option value="team" disabled>Team</Select.Option>
</Select>`}
          >
            <div style={frame}>
              <Select block aria-label="Plan" defaultValue="free">
                <Select.Option value="free">Free</Select.Option>
                <Select.Option value="team" disabled>Team</Select.Option>
              </Select>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="with-icons" title="With icons">
          <p>
            {c('leadingVisual')} draws an icon in a square, and {c('color')} tints it. Use it when the icon helps people
            recognize the option, like a category.
          </p>
          <CodeExample
            imports={["import { House, ShoppingCart } from 'lucide-react'", SELECT, FORM_CONTROL]}
            name="SelectWithIcons"
            code={`<FormControl>
  <FormControl.Label>Category</FormControl.Label>
  <Select block defaultValue="food">
    <Select.OptGroup label="Expenses">
      <Select.Option value="food" leadingVisual={ShoppingCart} color="var(--color-chart-2)">Food</Select.Option>
      <Select.Option value="housing" leadingVisual={House} color="var(--color-chart-1)">Housing</Select.Option>
    </Select.OptGroup>
  </Select>
</FormControl>`}
          >
            <div style={frame}>
              <FormControl>
                <FormControl.Label>Category</FormControl.Label>
                <Select block defaultValue="food">
                  <Select.OptGroup label="Expenses">
                    <Select.Option value="food" leadingVisual={ShoppingCart} color="var(--color-chart-2)">Food</Select.Option>
                    <Select.Option value="housing" leadingVisual={House} color="var(--color-chart-1)">Housing</Select.Option>
                    <Select.Option value="health" leadingVisual={Heart} color="var(--color-chart-3)">Health</Select.Option>
                    <Select.Option value="leisure" leadingVisual={Music} color="var(--color-chart-4)">Leisure</Select.Option>
                    <Select.Option value="transport" leadingVisual={Car} color="var(--color-chart-6)">Transportation</Select.Option>
                  </Select.OptGroup>
                </Select>
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="validation" title="With a validation message">
          <p>
            A {c('FormControl.Validation')} with {c('danger')} sets {c('aria-invalid')} on the Select and turns its border red.
          </p>
          <CodeExample
            imports={[SELECT, FORM_CONTROL]}
            name="SelectWithValidation"
            code={`<FormControl required>
  <FormControl.Label>Choice</FormControl.Label>
  <Select block placeholder="No choice selected">…</Select>
  <FormControl.Validation variant="danger">Choose an option</FormControl.Validation>
</FormControl>`}
          >
            <div style={{ ...frame, minHeight: '9rem' }}>
              <FormControl required>
                <FormControl.Label>Choice</FormControl.Label>
                <Select block placeholder="No choice selected">
                  <Select.Option value="one">Choice one</Select.Option>
                </Select>
                <FormControl.Validation variant="danger">Choose an option</FormControl.Validation>
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="select" title="Select">
          <p>
            The list is drawn at the end of the page, under the field and at least as wide as it, so a container that
            scrolls, such as a table or a dialog body, does not cut it. It opens above the field when there is no room below.
          </p>
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('ReactNode'), 'Required', 'Select.Option and Select.OptGroup.'],
              [c('value'), c('string'), '–', 'The chosen value, when you control it. Use it with onChange.'],
              [c('defaultValue'), c('string'), '–', 'The first value, when the Select keeps its own.'],
              [c('onChange'), c('(value: string) => void'), '–', 'Called with the value of the chosen option.'],
              [c('placeholder'), c('string'), c("'Select'"), 'Shown while nothing is chosen. It is not an option.'],
              [c('controlSize'), c("'sm' | 'md' | 'lg' | 'xl'"), c("'md'"), 'Height and text, from the scale of controls.'],
              [c('block'), c('boolean'), c('false'), 'Fills the width it has. By default the width fits the longest option.'],
              [c('validationStatus'), c("'error' | 'success'"), '–', 'Only sets aria-invalid. For the message, use FormControl.Validation.'],
              [c('name'), c('string'), '–', 'The name a form sends the value with.'],
              [c('disabled'), c('boolean'), c('false'), 'Turns the Select off.'],
              [c('aria-label'), c('string'), '–', 'A name, when there is no FormControl.Label.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="select-option" title="Select.Option">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('value'), c('string'), 'Required', 'A unique value, never shown. It is what a form sends.'],
              [c('children'), c('string'), 'Required', 'The text of the option.'],
              [c('disabled'), c('boolean'), c('false'), 'The option cannot be chosen.'],
              [c('leadingVisual'), c('ComponentType'), '–', 'An icon, in a square before the text. It is decorative.'],
              [c('color'), c('string'), '–', 'The color of that square, as a CSS value like var(--color-chart-2).'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="select-optgroup" title="Select.OptGroup">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('label'), c('string'), 'Required', 'The title of the group.'],
              [c('children'), c('ReactNode'), 'Required', 'The Select.Option items of the group.'],
              [c('disabled'), c('boolean'), c('false'), 'Turns off every option of the group.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
