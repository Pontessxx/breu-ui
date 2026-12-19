import { HeartPulse, House, Music, ShoppingCart } from 'lucide-react'
import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { Checkbox } from '../../../components/atoms/Checkbox/Checkbox.tsx'
import { ToggleSwitch } from '../../../components/atoms/ToggleSwitch/ToggleSwitch.tsx'
import { Radio } from '../../../components/atoms/Radio/Radio.tsx'
import { Select } from '../../../components/atoms/Select/Select.tsx'
import { Textarea } from '../../../components/atoms/Textarea/Textarea.tsx'
import { TextInput } from '../../../components/atoms/TextInput/TextInput.tsx'
import { AnatomyDiagram } from '../../../components/molecules/AnatomyDiagram/AnatomyDiagram.tsx'
import { ActionList } from '../../../components/molecules/ActionList/ActionList.tsx'
import { ActionMenu } from '../../../components/molecules/ActionMenu/ActionMenu.tsx'
import { Autocomplete, type AutocompleteItem } from '../../../components/molecules/Autocomplete/Autocomplete.tsx'
import { Banner } from '../../../components/molecules/Banner/Banner.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { DocsExample } from '../../../components/molecules/DocsExample/DocsExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { CheckboxGroup } from '../../../components/molecules/CheckboxGroup/CheckboxGroup.tsx'
import { RadioGroup } from '../../../components/molecules/RadioGroup/RadioGroup.tsx'
import { FormControl } from '../../../components/molecules/FormControl/FormControl.tsx'
import { ShowcaseItem } from '../../../components/molecules/ShowcaseItem/ShowcaseItem.tsx'
import { TextInputWithTokens, type TextInputToken } from '../../../components/molecules/TextInputWithTokens/TextInputWithTokens.tsx'
import { DateRangePicker, type DateRange } from '../../../components/molecules/DateRangePicker/DateRangePicker.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'
import './FormsPage.scss'

const c = (text: string) => <Code size="md">{text}</Code>

/** Um formulário de exemplo, em uma ou duas colunas, para comparar a estrutura. */
function SampleForm({ name, columns }: { name: string; columns: 1 | 2 }) {
  const first = (
    <>
      <FormControl>
        <FormControl.Label>Name</FormControl.Label>
        <TextInput defaultValue="Mona Lisa" />
      </FormControl>
      <FormControl>
        <FormControl.Label>Username</FormControl.Label>
        <TextInput defaultValue="monalisa" />
      </FormControl>
      <RadioGroup name={`${name}-interface`}>
        <RadioGroup.Label>Preferred component interface</RadioGroup.Label>
        <Radio defaultChecked>Figma library</Radio>
        <Radio>CSS</Radio>
        <Radio>React components</Radio>
      </RadioGroup>
    </>
  )
  const second = (
    <>
      <RadioGroup name={`${name}-discipline`}>
        <RadioGroup.Label>Primary discipline</RadioGroup.Label>
        <Radio defaultChecked>Design</Radio>
        <Radio>Engineering</Radio>
        <Radio>Product</Radio>
      </RadioGroup>
      <FormControl>
        <FormControl.Label>Timezone</FormControl.Label>
        <Select defaultValue="est">
          <Select.Option value="est">(UTC-05:00) Eastern Time</Select.Option>
        </Select>
      </FormControl>
      <FormControl>
        <FormControl.Label>Bio</FormControl.Label>
        <Textarea placeholder="Tell us a little bit about yourself" />
      </FormControl>
    </>
  )

  return (
    <div className={`forms-page__panel forms-page__form forms-page__form--${columns}`}>
      <div className="forms-page__column">{first}</div>
      <div className="forms-page__column">{second}</div>
    </div>
  )
}

const CATEGORIES: AutocompleteItem[] = ['Housing', 'Food', 'Transport', 'Leisure'].map((name) => ({ id: name, text: name }))

/** Um Autocomplete de categories para as amostras da página. Com `openEnded`, aceita um nome novo. */
function CategoryField({ openEnded = false, defaultValue }: { openEnded?: boolean; defaultValue: string }) {
  const [items, setItems] = useState(CATEGORIES)
  const [value, setValue] = useState(defaultValue)
  const query = value.trim()
  const canAdd = openEnded && query !== '' && !items.some((item) => item.text.toLowerCase() === query.toLowerCase())
  return (
    <Autocomplete>
      <Autocomplete.Input value={value} onChange={(event) => setValue(event.target.value)} />
      <Autocomplete.Overlay>
        <Autocomplete.Menu
          aria-label="Categories"
          items={items}
          selectedItemIds={[]}
          addNewItem={canAdd ? { id: query, text: `Add “${query}”`, handleAddItem: (item) => setItems([...items, { id: item.id, text: item.id }]) } : undefined}
          onSelectedChange={(item) => setValue((item as AutocompleteItem).text)}
        />
      </Autocomplete.Overlay>
    </Autocomplete>
  )
}

const TAGS: TextInputToken[] = ['react', 'css'].map((text) => ({ id: text, text }))

/** Um campo de tags para a amostra: tirar um token o remove da lista. */
function TagsField() {
  const [tags, setTags] = useState(TAGS)
  return (
    <FormControl>
      <FormControl.Label>Tags</FormControl.Label>
      <TextInputWithTokens tokens={tags} onTokenRemove={(id) => setTags(tags.filter((tag) => tag.id !== id))} />
    </FormControl>
  )
}

/** Um interruptor que mostra, embaixo, o campo que depende dele. */
function ProgressiveDemo() {
  const [on, setOn] = useState(true)
  return (
    <div style={{ width: '100%', maxWidth: '20rem', display: 'grid', gap: '1rem' }}>
      <ToggleSwitch checked={on} onChange={(event) => setOn(event.target.checked)} caption="Get a summary of what happened">
        Email notifications
      </ToggleSwitch>
      {on && (
        <FormControl>
          <FormControl.Label>How often</FormControl.Label>
          <Select defaultValue="weekly">
            <Select.Option value="daily">Every day</Select.Option>
            <Select.Option value="weekly">Every week</Select.Option>
          </Select>
        </FormControl>
      )}
    </div>
  )
}

/** Um período: começa vazio e o usuário escolhe pelos atalhos ou pelo calendário. */
function PeriodField() {
  const [period, setPeriod] = useState<DateRange>({ start: null, end: null })
  return (
    <DateRangePicker aria-label="Report period" value={period} onChange={setPeriod} placeholder="Choose the dates">
      <DateRangePicker.Preset range="last7">Last 7 days</DateRangePicker.Preset>
      <DateRangePicker.Preset range="thisMonth">This month</DateRangePicker.Preset>
    </DateRangePicker>
  )
}

export function FormsPage() {
  return (
    <DocsPage title="Forms" description="How to ask for information with the least effort for the person filling it in">
      <p>
        These guidelines aim to reduce the effort and the mental load of tasks that need input from the person: creating
        something, changing a setting, or signing in.
      </p>

      <DocsSection id="formcontrol-anatomy" title="FormControl anatomy">
        <p>A form control joins a label, an input, an optional caption, and a validation message, all linked to each other.</p>
        <DocsExample layout="row">
          <AnatomyDiagram
            label="Anatomy of a text field: label, required field indicator, input, validation message and caption"
            rows={[
              {
                left: 'Label',
                right: 'Required field indicator',
                children: (
                  <FormControl required>
                    <FormControl.Label>Name</FormControl.Label>
                  </FormControl>
                ),
              },
              { left: 'Input', children: <TextInput aria-label="Name" aria-invalid="true" defaultValue="Mona L!$a" readOnly /> },
              {
                left: 'Validation',
                children: (
                  <FormControl>
                    <FormControl.Validation variant="danger">Names may not contain symbols</FormControl.Validation>
                  </FormControl>
                ),
              },
              {
                left: 'Caption',
                children: (
                  <FormControl>
                    <FormControl.Caption>This will be publicly visible</FormControl.Caption>
                  </FormControl>
                ),
              },
            ]}
          />
          <AnatomyDiagram
            label="Anatomy of a checkbox: input, label and caption"
            rows={[
              {
                left: 'Input',
                right: 'Label and caption',
                children: (
                  <Checkbox defaultChecked readOnly caption="Most common selection">
                    Option one
                  </Checkbox>
                ),
              },
            ]}
          />
        </DocsExample>

        <DocsSubsection id="label" title="Label (required)">
          <p>
            Labels are descriptive and short, ideally three words or fewer, in sentence case: "Project name", "Payment
            method". If a label is too long, move the extra context to a caption.
          </p>
          <p>
            A placeholder is never a replacement for a label. It disappears when someone types, its color is often too light
            to read, and screen readers do not take it as a label.
          </p>
          <DoDont
            do="Give every field a visible label, above it. Keep it short: Project name."
            dont="Do not use the placeholder as the only label, or write the label as a sentence."
            doSample={
              <FormControl>
                <FormControl.Label>Project name</FormControl.Label>
                <TextInput />
              </FormControl>
            }
            dontSample={<TextInput aria-label="Project name" placeholder="Please enter the name of your project here" />}
          />
        </DocsSubsection>

        <DocsSubsection id="required-field-indicator" title="Required field indicator">
          <p>
            A required field is visibly marked as required, with an asterisk after the label. A field that looks required must
            also be required in the code, with the {c('required')} attribute. A single checkbox or radio cannot be required.
          </p>
          <p>
            The exception is a form where everything is obviously required, like a sign-in form. There, validation on submit
            says what is missing.
          </p>
          <DocsExample>
            <FormControl required>
              <FormControl.Label>Name</FormControl.Label>
              <TextInput />
            </FormControl>
          </DocsExample>
        </DocsSubsection>

        <DocsSubsection id="input" title="Input (required)">
          <p>
            The input is the control the person uses to set the value. It may come filled with a smart default, but do not
            assume too much about what the person needs.
          </p>
        </DocsSubsection>

        <DocsSubsection id="caption" title="Caption">
          <p>
            Optional helper text: context about the field, how the data will be used, or how to fill it in. Keep it as short as
            you can. It adds to the label, and does not repeat the label or any other part of the control. If it feels
            redundant, remove it.
          </p>
          <DocsExample layout="row">
            <FormControl>
              <FormControl.Label>Name</FormControl.Label>
              <TextInput />
              <FormControl.Caption>This will be publicly visible</FormControl.Caption>
            </FormControl>
            <FormControl>
              <FormControl.Label>Name</FormControl.Label>
              <TextInput />
              <FormControl.Caption>Enter your name</FormControl.Caption>
            </FormControl>
          </DocsExample>
          <DoDont
            do="Write a caption that adds new information, like who can see the value."
            dont="Do not write a caption that repeats the label."
            doSample={
              <FormControl>
                <FormControl.Label>Name</FormControl.Label>
                <TextInput />
                <FormControl.Caption>This will be publicly visible</FormControl.Caption>
              </FormControl>
            }
            dontSample={
              <FormControl>
                <FormControl.Label>Name</FormControl.Label>
                <TextInput />
                <FormControl.Caption>Enter your name</FormControl.Caption>
              </FormControl>
            }
          />
        </DocsSubsection>

        <DocsSubsection id="validation-message" title="Validation message">
          <p>
            Prefer one validation message per field or group of fields, saying why the value is not valid, so the person can
            fix it. An individual checkbox or radio has no message or error style of its own.
          </p>
          <p>
            When a validation message appears, hide a caption that says the same, and do not repeat the caption inside the
            message.
          </p>
          <DocsExample>
            <FormControl required>
              <FormControl.Label>Name</FormControl.Label>
              <TextInput defaultValue="Mona L!$a" />
              <FormControl.Validation variant="danger">Names may not contain symbols</FormControl.Validation>
            </FormControl>
          </DocsExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="input-methods" title="Input methods">
        <DocsSubsection id="open-ended-text" title="Open-ended text">
          <DocsExample layout="row">
            <ShowcaseItem title="Autocomplete (open-ended)">
              <FormControl>
                <FormControl.Label>Name</FormControl.Label>
                <CategoryField openEnded defaultValue="Pets" />
              </FormControl>
            </ShowcaseItem>
            <ShowcaseItem title="Textarea">
              <FormControl>
                <FormControl.Label>Bio</FormControl.Label>
                <Textarea defaultValue="I am part cat and part octopus. I love coding and dressing up." />
              </FormControl>
            </ShowcaseItem>
            <ShowcaseItem title="Text input">
              <FormControl>
                <FormControl.Label>Name</FormControl.Label>
                <TextInput defaultValue="Mona Lisa" />
              </FormControl>
            </ShowcaseItem>
          </DocsExample>
          <p>
            Use an open-ended text field when the field does not have a list of possible values. If the input can suggest
            values, use autocomplete, so the person can pick one or type their own.
          </p>
        </DocsSubsection>
        <DocsSubsection id="list-of-values" title="A list of values">
          <DocsExample layout="row">
            <ShowcaseItem title="TextInputWithTokens">
              <TagsField />
            </ShowcaseItem>
          </DocsExample>
          <p>
            Use tokens when the value is a list the person builds, like tags or recipients. Each item is a token inside the
            field, and can be removed with its × or with Backspace. When the items come from a known list, use the tokens of
            the Autocomplete, which also suggests values.
          </p>
        </DocsSubsection>
        <DocsSubsection id="period" title="A period of time">
          <DocsExample layout="row">
            <ShowcaseItem title="DateRangePicker">
              <PeriodField />
            </ShowcaseItem>
          </DocsExample>
          <p>
            Use a date range picker when the person chooses a start and an end, like the period of a report. The shortcuts
            cover the common ranges, so most people do not open the calendar. Give it a name with {c('aria-label')}, since it
            has no label of its own, and set {c('maxDate')} when the future makes no sense. See the{' '}
            <Link inline to="/components/daterangepicker">DateRangePicker</Link> component.
          </p>
        </DocsSubsection>
        <DocsSubsection id="selectable-options" title="A set of selectable options">
          <DocsExample layout="row">
            <ShowcaseItem title="Action menu">
              <ActionMenu>
                <ActionMenu.Button>Best item</ActionMenu.Button>
                <ActionMenu.Overlay>
                  <ActionList.Item>Menu item 1</ActionList.Item>
                  <ActionList.Item>Menu item 2</ActionList.Item>
                  <ActionList.Item>Menu item 3</ActionList.Item>
                </ActionMenu.Overlay>
              </ActionMenu>
            </ShowcaseItem>
            <ShowcaseItem title="Autocomplete">
              <FormControl>
                <FormControl.Label>Category</FormControl.Label>
                <CategoryField defaultValue="Housing" />
              </FormControl>
            </ShowcaseItem>
            <ShowcaseItem title="Select">
              <FormControl>
                <FormControl.Label>Category</FormControl.Label>
                <Select defaultValue="food">
                    <Select.OptGroup label="Expenses">
                      <Select.Option value="food" leadingVisual={ShoppingCart} color="var(--color-chart-2)">Food</Select.Option>
                      <Select.Option value="housing" leadingVisual={House} color="var(--color-chart-1)">Housing</Select.Option>
                      <Select.Option value="health" leadingVisual={HeartPulse} color="var(--color-chart-3)">Health</Select.Option>
                      <Select.Option value="leisure" leadingVisual={Music} color="var(--color-chart-4)">Leisure</Select.Option>
                    </Select.OptGroup>
                </Select>
              </FormControl>
            </ShowcaseItem>
            <ShowcaseItem title="Radio group">
              <RadioGroup name="methods-discipline">
                <RadioGroup.Label>Primary discipline</RadioGroup.Label>
                <Radio defaultChecked>Design</Radio>
                <Radio>Engineering</Radio>
                <Radio>Product</Radio>
              </RadioGroup>
            </ShowcaseItem>
            <ShowcaseItem title="Checkbox group">
              <CheckboxGroup>
                <CheckboxGroup.Label>Include</CheckboxGroup.Label>
                <Checkbox defaultChecked>Releases</Checkbox>
                <Checkbox defaultChecked>Packages</Checkbox>
                <Checkbox>Environments</Checkbox>
              </CheckboxGroup>
            </ShowcaseItem>
            <ShowcaseItem title="ToggleSwitch">
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                <ToggleSwitch defaultChecked>Payment reminders</ToggleSwitch>
                <ToggleSwitch>Weekly summary</ToggleSwitch>
              </div>
            </ShowcaseItem>
          </DocsExample>
          <p>
            Show a set of selectable options when the number of possible values is finite. The select, the action menu and the
            autocomplete share the same list, so they look and behave alike.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="structure" title="Structure">
        <p>
          Forms should have a structure that makes them easy to scan. A form that flows vertically is easier for sighted
          people to scan.
        </p>
        <DocsExample layout="row">
          <ShowcaseItem title="Do" tone="do" caption="Default to vertically stacked FormControls">
            <SampleForm name="do" columns={1} />
          </ShowcaseItem>
          <ShowcaseItem title="Don't" tone="dont" caption="Don't lay out a form in columns just to reduce its height">
            <SampleForm name="dont" columns={2} />
          </ShowcaseItem>
        </DocsExample>

        <DocsSubsection id="order" title="Order of form controls">
          <p>Form fields should be in a predictable order that flows naturally. To get an intuitive flow:</p>
          <ul>
            <li>Order the fields by how important they are.</li>
            <li>Keep related fields near each other.</li>
            <li>
              When you can, keep the inputs that need the keyboard near each other, so people who use a mouse do not switch
              back and forth between clicking and typing.
            </li>
          </ul>
        </DocsSubsection>

        <DocsSubsection id="sizing" title="Sizing form controls">
          <h4 className="forms-page__heading">Hint at the expected length of the value</h4>
          <div className="forms-page__sizing">
            <div className="forms-page__panel forms-page__sizing-rows">
              <div className="forms-page__sizing-row">
                <FormControl width="12rem">
                  <FormControl.Label>First name</FormControl.Label>
                  <TextInput defaultValue="Mona" />
                </FormControl>
                <span className="forms-page__note">Default width, because it is unlikely to need more space</span>
              </div>
              <div className="forms-page__sizing-row">
                <FormControl width="9rem">
                  <FormControl.Label>Date of birth</FormControl.Label>
                  <TextInput defaultValue="10/19/2007" />
                </FormControl>
                <span className="forms-page__note">Sized to fit 10 characters</span>
              </div>
              <div className="forms-page__sizing-row">
                <FormControl>
                  <FormControl.Label>Continent</FormControl.Label>
                  <Select defaultValue="na">
                      <Select.Option value="na">North America</Select.Option>
                      <Select.Option value="sa">South America</Select.Option>
                  </Select>
                </FormControl>
                <span className="forms-page__note">Sized to fit the longest option</span>
              </div>
              <div className="forms-page__sizing-row">
                <FormControl width="100%">
                  <FormControl.Label>Email address</FormControl.Label>
                  <TextInput defaultValue="monalisa@example.com" />
                </FormControl>
                <span className="forms-page__note">Widened to fit long addresses</span>
              </div>
              <div className="forms-page__sizing-row">
                <FormControl width="12rem">
                  <FormControl.Label>Bio</FormControl.Label>
                  <Textarea rows={2} />
                </FormControl>
                <span className="forms-page__note">Shortened to encourage brevity</span>
              </div>
            </div>
            <div className="forms-page__sizing-text">
              <p>Form controls should be sized to fit their value. Start with the default width, and adjust as needed.</p>
              <ul>
                <li>
                  Single-line text inputs start with a default width. It can be changed to fit the approximate length of the
                  text. If the length can fall in a wide range, keep the default length, or fill the width of the parent.
                </li>
                <li>Multi-line text inputs get a default width and height, which can change to fit longer blocks of text.</li>
                <li>
                  A select is as wide as the text of its longest option. Do not override this, unless it is to make the
                  dropdown fill the width of its parent.
                </li>
                <li>Checkbox and radio inputs have fixed dimensions.</li>
              </ul>
            </div>
          </div>

          <h4 className="forms-page__heading">Maintain page hierarchy</h4>
          <p>
            Input components come in size variants, which change the text and the padding, so the control keeps the hierarchy
            of what is next to it. The height comes from {c('--control-*')}.
          </p>
          <DocsExample layout="row">
            {(['sm', 'md', 'lg', 'xl'] as const).map((step) => (
              <ShowcaseItem key={step} title={step}>
                <TextInput controlSize={step} aria-label={`Size ${step}`} defaultValue="Mona Lisa" />
              </ShowcaseItem>
            ))}
          </DocsExample>
        </DocsSubsection>

        <DocsSubsection id="grouping" title="Grouping form controls">
          <p>
            Fields that are closely related are grouped visually and have one label for the group. A group of checkboxes or
            radios has a title and, when needed, one caption and one validation message for the whole set.
          </p>
          <DocsExample layout="row">
            <CheckboxGroup>
              <CheckboxGroup.Label>Notify me about</CheckboxGroup.Label>
              <Checkbox defaultChecked>Releases</Checkbox>
              <Checkbox>Packages</Checkbox>
              <Checkbox>Environments</Checkbox>
            </CheckboxGroup>
            <RadioGroup name="grouping-discipline">
              <RadioGroup.Label>Primary discipline</RadioGroup.Label>
              <Radio defaultChecked>Design</Radio>
              <Radio>Engineering</Radio>
              <Radio>Product</Radio>
            </RadioGroup>
          </DocsExample>
        </DocsSubsection>
        <DocsSubsection id="progressive-disclosure" title="Progressively disclosed form controls">
          <p>
            Show or hide controls based on earlier choices, to keep the form short. For example, a switch can reveal the
            options that depend on it.
          </p>
          <DocsExample>
            <ProgressiveDemo />
          </DocsExample>
          <p>
            A checked checkbox or radio can reveal a related control under it. If the parent gives enough context, the
            nested label can be hidden from view, but it must still have text for screen readers. If it does not, show the
            label, and make sure it does not clash with the label of the parent.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="validation" title="Validation">
        <p>
          Use Breu's own validation messages, not the ones of the browser. The browser's messages are not announced well by
          screen readers, and do not match the style. Avoid disabled submit buttons: they do not say what the person has to do
          next.
        </p>
        <DocsSubsection id="validation-statuses" title="Validation statuses">
          <p>
            <b>Error.</b> Every invalid field has a message that says why the value fails and how to fix it. Write "Enter an
            email like name@example.com", not "Invalid input".
          </p>
          <p>
            <b>Success.</b> Optional, for when extra assurance helps, like confirming that a project name is free.
          </p>
          <DocsExample layout="row">
            <FormControl>
              <FormControl.Label>Email</FormControl.Label>
              <TextInput defaultValue="mona@" />
              <FormControl.Validation variant="danger">Enter an email like name@example.com</FormControl.Validation>
            </FormControl>
            <FormControl>
              <FormControl.Label>Project name</FormControl.Label>
              <TextInput defaultValue="breu-ui" />
              <FormControl.Validation variant="success">This name is available</FormControl.Validation>
            </FormControl>
          </DocsExample>
        </DocsSubsection>

        <DocsSubsection id="validation-on-submit" title="Validation on submit">
          <p>
            The default on the web is to validate when the form is sent, so people move through it quickly. When it fails,
            guide the person to the invalid inputs.
          </p>
          <ul>
            <li>With three or more errors, show an interactive summary of errors.</li>
            <li>Otherwise, move focus to the first invalid input, and scroll to it.</li>
            <li>Mark every invalid input with {c('aria-invalid="true"')}.</li>
            <li>
              Link every inline error to its input with {c('aria-describedby')}. If the error leaves the page, remove the
              attribute too.
            </li>
          </ul>
          <p>
            Do not use live regions for validation. Use focus and the right markup. If the summary has no focusable element,
            focus its title.
          </p>
          <h4 className="forms-page__heading">Interactive summary of errors</h4>
          <p>
            An alert at the top of the form lists the invalid inputs as links, and each link moves focus to its field. The
            alert receives focus when it appears.
          </p>
          <DocsExample>
            <Banner variant="critical">
              <Banner.Title as="h3">3 fields need attention</Banner.Title>
              <Banner.Description>
                <ul className="forms-page__summary">
                <li>
                <Link inline href="#demo-name">Enter your name</Link>
                </li>
                <li>
                <Link inline href="#demo-email">Enter an email like name@example.com</Link>
                </li>
                <li>
                <Link inline href="#demo-phone">Enter a phone number with the area code</Link>
                </li>
                </ul>
              </Banner.Description>
            </Banner>
            <FormControl id="demo-name" required>
              <FormControl.Label>Name</FormControl.Label>
              <TextInput />
              <FormControl.Validation variant="danger">Enter your name</FormControl.Validation>
            </FormControl>
            <FormControl id="demo-email" required>
              <FormControl.Label>Email</FormControl.Label>
              <TextInput />
              <FormControl.Validation variant="danger">Enter an email like name@example.com</FormControl.Validation>
            </FormControl>
            <FormControl id="demo-phone" required>
              <FormControl.Label>Phone</FormControl.Label>
              <TextInput />
              <FormControl.Validation variant="danger">Enter a phone number with the area code</FormControl.Validation>
            </FormControl>
          </DocsExample>
          <p>After a failed submit, inline validation can be used to give faster feedback.</p>
        </DocsSubsection>

        <DocsSubsection id="inline-validation" title="Inline validation">
          <p>
            It gives immediate feedback, but it has costs: a check on the server makes the form feel slower, and a screen
            reader user can be interrupted by the message of the previous field when they move on.
          </p>
          <ul>
            <li>For a field that is still valid, validate only after the person changed it and left the field.</li>
            <li>
              Once a field is invalid and was validated, it can validate while the person types or selects, so the error
              disappears as soon as it is fixed.
            </li>
            <li>If the check can take more than a second, show that it is loading.</li>
          </ul>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="submission" title="Submission">
        <p>
          A form sends and saves data the same way as the rest of the product: see the Saving pattern. The button says what it
          does, with a verb: "Save budget", not "OK".
        </p>
      </DocsSection>

      <DocsSection id="degraded-forms" title="Handling degraded forms">
        <p>A serious system error can stop a form from working as it should.</p>
        <DocsSubsection id="failed-submission" title="Failed submission">
          <p>
            If the data cannot be saved, do not remove or disable the fields or the submit button. Tell the person that the
            form is read-only and cannot be saved. If they send it anyway, show a dialog that explains it.
          </p>
        </DocsSubsection>
        <DocsSubsection id="no-form-data" title="No form data is available">
          <p>If none of the data can be read, remove the form and show a message that explains why it is not available.</p>
        </DocsSubsection>
        <DocsSubsection id="partial-form-data" title="Form data is partially available">
          <p>
            Disable only the fields whose data cannot be read, and show an error message under them. Disabling signals that
            something is wrong, because those fields are not really empty.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="form-components" title="Form components">
        <DocsTable
          columns={['Component', 'Use', 'Status']}
          rows={[
            [c('FormControl'), 'Joins the label, the input, the caption and the validation message', 'Ready'],
            [c('TextInput'), 'A single line of text', 'Ready'],
            [c('Textarea'), 'Several lines of text', 'Ready'],
            [c('TextInputWithTokens'), 'A list of values, as tokens inside the field', 'Experimental'],
            [c('Autocomplete'), 'Suggests values while the person types, with one or many choices', 'Experimental'],
            [c('Select'), 'One option from a list', 'Ready'],
            [c('Checkbox'), 'One choice that is on or off', 'Ready'],
            [c('CheckboxGroup'), 'Several choices from a short list, with one label', 'Experimental'],
            [c('Radio'), 'One option of a group', 'Ready'],
            [c('RadioGroup'), 'One choice from a short list, with one label', 'Experimental'],
            [c('DateRangePicker'), 'A start and an end date, with shortcuts', 'Experimental'],
            [c('ToggleSwitch'), 'On and off, with an immediate effect', 'Ready'],
            [c('SegmentedControl'), 'One view or period among a few', 'Ready'],
            [c('ActionMenu'), 'A button that opens a list of actions', 'Ready'],
          ]}
        />
      </DocsSection>
    </DocsPage>
  )
}
