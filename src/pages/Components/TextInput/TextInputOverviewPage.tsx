import { CircleCheck, Mail, Phone, Search, User, X } from 'lucide-react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { TextInput } from '../../../components/atoms/TextInput/TextInput.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { FormControl } from '../../../components/molecules/FormControl/FormControl.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const TEXT_INPUT = "import { TextInput } from './components/atoms/TextInput/TextInput.tsx'"
const FORM_CONTROL = "import { FormControl } from './components/molecules/FormControl/FormControl.tsx'"

export function TextInputOverviewPage() {
  return (
    <ComponentPage
      name="TextInput"
      slug="textinput"
      description="TextInput is used to set a value that is a single line of text"
      status="Ready"
      source="src/components/atoms/TextInput"
      storybookId="atoms-textinput"
    >
      <DocsSection id="textinput-and-formcontrol" title="TextInput and FormControl">
        <p>
          They are two different pieces, and you usually use them together. The {c('TextInput')} is the box where people type:
          nothing more. The {c('FormControl')} is the wrapper around it: it adds the label, the caption, the required mark
          and the validation message, and links them to the field.
        </p>
        <DocsTable
          columns={['Aspect', 'TextInput', 'FormControl']}
          rows={[
            ['What it is', 'The input box', 'The label, caption and message around a field'],
            ['Draws', 'Border, value, placeholder, icons, button', 'Label, asterisk, caption, validation message'],
            ['Works alone', 'Yes, but it has no label, so pass aria-label', 'No: it needs a field inside'],
            ['Also wraps', '–', 'Textarea, Select and Autocomplete'],
          ]}
        />
        <p>
          Every example below sits inside a FormControl, because a field without a visible label is rare. The code shows it,
          so you can see what each piece does.
        </p>
      </DocsSection>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <CodeExample
            imports={[TEXT_INPUT, FORM_CONTROL]}
            name="DefaultTextInput"
            code={`<FormControl>
  <FormControl.Label>Name</FormControl.Label>
  <TextInput />
</FormControl>`}
          >
            <FormControl>
              <FormControl.Label>Name</FormControl.Label>
              <TextInput />
            </FormControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="alone" title="Without a FormControl">
          <p>
            Alone, the TextInput is only the box. When another text already names it, like a heading or a button beside it,
            give it an {c('aria-label')}. Do this only when the label would repeat what is already on the screen.
          </p>
          <CodeExample imports={[TEXT_INPUT]} name="BareTextInput" code={`<TextInput aria-label="Email address" placeholder="Email address" />`}>
            <div style={{ width: '100%', maxWidth: '20rem' }}>
              <TextInput aria-label="Email address" placeholder="Email address" />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="required" title="Required">
          <p>
            The {c('required')} goes on the FormControl. The label gets an asterisk and the field gets the attribute.
          </p>
          <CodeExample
            imports={[TEXT_INPUT, FORM_CONTROL]}
            name="RequiredTextInput"
            code={`<FormControl required>
  <FormControl.Label>Name</FormControl.Label>
  <TextInput />
</FormControl>`}
          >
            <FormControl required>
              <FormControl.Label>Name</FormControl.Label>
              <TextInput />
            </FormControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="sizes" title="Custom size">
          <p>
            {c('controlSize')} follows the scale of controls: sm, md, lg and xl. Use smaller sizes in compact spaces and larger
            ones in open spaces or next to large elements.
          </p>
          <CodeExample
            imports={[TEXT_INPUT]}
            name="TextInputSizes"
            code={`<TextInput aria-label="Small" controlSize="sm" placeholder="Small" />
<TextInput aria-label="Medium" placeholder="Medium (default)" />
<TextInput aria-label="Large" controlSize="lg" placeholder="Large" />
<TextInput aria-label="Extra large" controlSize="xl" placeholder="Extra large" />`}
          >
            <div style={{ display: 'grid', gap: '0.75rem', width: '100%', maxWidth: '20rem' }}>
              <TextInput aria-label="Small" controlSize="sm" placeholder="Small" />
              <TextInput aria-label="Medium" placeholder="Medium (default)" />
              <TextInput aria-label="Large" controlSize="lg" placeholder="Large" />
              <TextInput aria-label="Extra large" controlSize="xl" placeholder="Extra large" />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="monospace" title="Monospace value">
          <p>Use {c('monospace')} for values that look like code, like a token from a configuration.</p>
          <CodeExample
            imports={[TEXT_INPUT, FORM_CONTROL]}
            name="MonospaceTextInput"
            code={`<FormControl>
  <FormControl.Label>Access token</FormControl.Label>
  <TextInput monospace defaultValue="ghp_a1b2c3d4e5f6" />
</FormControl>`}
          >
            <FormControl>
              <FormControl.Label>Access token</FormControl.Label>
              <TextInput monospace defaultValue="ghp_a1b2c3d4e5f6" />
            </FormControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="caption" title="With a caption">
          <p>
            {c('FormControl.Caption')} gives context, like who sees the value. The TextInput gets the {c('aria-describedby')}
            by itself.
          </p>
          <CodeExample
            imports={[TEXT_INPUT, FORM_CONTROL]}
            name="TextInputWithCaption"
            code={`<FormControl>
  <FormControl.Label>Name</FormControl.Label>
  <TextInput />
  <FormControl.Caption>This will be publicly visible</FormControl.Caption>
</FormControl>`}
          >
            <FormControl>
              <FormControl.Label>Name</FormControl.Label>
              <TextInput />
              <FormControl.Caption>This will be publicly visible</FormControl.Caption>
            </FormControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="validation" title="With a validation message">
          <p>
            A {c('FormControl.Validation')} with {c('danger')} makes the field invalid: {c('aria-invalid')} and the red border,
            with no prop on the TextInput. With {c('success')} it confirms the value, with a check and a green message: the
            field itself does not change.
          </p>
          <CodeExample
            imports={[TEXT_INPUT, FORM_CONTROL]}
            name="TextInputWithValidation"
            code={`<FormControl required>
  <FormControl.Label>Name</FormControl.Label>
  <TextInput defaultValue="Mona L!$a" />
  <FormControl.Validation variant="danger">Names may not contain symbols</FormControl.Validation>
</FormControl>

<FormControl>
  <FormControl.Label>Project name</FormControl.Label>
  <TextInput defaultValue="breu-ui" />
  <FormControl.Validation variant="success">This name is available</FormControl.Validation>
</FormControl>`}
          >
            <div style={{ display: 'grid', gap: '1.5rem', width: '100%', maxWidth: '20rem' }}>
              <FormControl required>
                <FormControl.Label>Name</FormControl.Label>
                <TextInput defaultValue="Mona L!$a" />
                <FormControl.Validation variant="danger">Names may not contain symbols</FormControl.Validation>
              </FormControl>
              <FormControl>
                <FormControl.Label>Project name</FormControl.Label>
                <TextInput defaultValue="breu-ui" />
                <FormControl.Validation variant="success">This name is available</FormControl.Validation>
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="leading-visual" title="With a leading visual">
          <p>
            {c('leadingVisual')} puts something at the start, inside the field. Prefer an icon, but a short text like “$” or
            “%” works. Avoid using a leading and a trailing visual together.
          </p>
          <CodeExample
            imports={["import { Search } from 'lucide-react'", TEXT_INPUT, FORM_CONTROL]}
            name="TextInputWithLeadingVisual"
            code={`<FormControl>
  <FormControl.Label>Search</FormControl.Label>
  <TextInput leadingVisual={Search} placeholder="Search" />
</FormControl>

<FormControl>
  <FormControl.Label>Amount</FormControl.Label>
  <TextInput leadingVisual="$" placeholder="0.00" />
</FormControl>`}
          >
            <div style={{ display: 'grid', gap: '1rem', width: '100%', maxWidth: '20rem' }}>
              <FormControl>
                <FormControl.Label>Search</FormControl.Label>
                <TextInput leadingVisual={Search} placeholder="Search" />
              </FormControl>
              <FormControl>
                <FormControl.Label>Amount</FormControl.Label>
                <TextInput leadingVisual="$" placeholder="0.00" />
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="trailing-visual" title="With a trailing visual">
          <p>{c('trailingVisual')} is the same, at the end. It is good for a unit or a state, like a check.</p>
          <CodeExample
            imports={["import { CircleCheck } from 'lucide-react'", TEXT_INPUT, FORM_CONTROL]}
            name="TextInputWithTrailingVisual"
            code={`<FormControl>
  <FormControl.Label>Project name</FormControl.Label>
  <TextInput trailingVisual={CircleCheck} defaultValue="breu-ui" />
</FormControl>`}
          >
            <FormControl>
              <FormControl.Label>Project name</FormControl.Label>
              <TextInput trailingVisual={CircleCheck} defaultValue="breu-ui" />
            </FormControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="trailing-action" title="With a trailing action">
          <p>
            {c('trailingAction')} is a button inside the field that acts on it, most often to clear it. Give it an{' '}
            {c('aria-label')}: it has no text. Avoid it together with a trailing visual.
          </p>
          <CodeExample
            imports={["import { X } from 'lucide-react'", TEXT_INPUT, FORM_CONTROL]}
            name="TextInputWithAction"
            code={`<FormControl>
  <FormControl.Label>Name</FormControl.Label>
  <TextInput defaultValue="Mona Lisa" trailingAction={<TextInput.Action icon={X} aria-label="Clear input" />} />
</FormControl>`}
          >
            <FormControl>
              <FormControl.Label>Name</FormControl.Label>
              <TextInput defaultValue="Mona Lisa" trailingAction={<TextInput.Action icon={X} aria-label="Clear input" />} />
            </FormControl>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="field-types" title="Username, email and phone">
          <p>
            These are a {c('TextInput')} with the right {c('type')}, {c('autoComplete')} and an icon. The {c('type')} makes
            phones show the right keyboard, and {c('autoComplete')} lets the browser and password managers fill the field.
            For a password, use a {c('PasswordInput')}.
          </p>
          <CodeExample
            imports={["import { Mail, Phone, User } from 'lucide-react'", TEXT_INPUT, FORM_CONTROL]}
            name="TextInputFieldTypes"
            code={`<FormControl>
  <FormControl.Label>Username</FormControl.Label>
  <TextInput leadingVisual={User} autoComplete="username" />
</FormControl>

<FormControl>
  <FormControl.Label>Email</FormControl.Label>
  <TextInput leadingVisual={Mail} type="email" autoComplete="email" />
</FormControl>

<FormControl>
  <FormControl.Label>Phone</FormControl.Label>
  <TextInput leadingVisual={Phone} type="tel" autoComplete="tel" />
</FormControl>`}
          >
            <div style={{ display: 'grid', gap: '1rem', width: '100%', maxWidth: '20rem' }}>
              <FormControl>
                <FormControl.Label>Username</FormControl.Label>
                <TextInput leadingVisual={User} autoComplete="username" />
              </FormControl>
              <FormControl>
                <FormControl.Label>Email</FormControl.Label>
                <TextInput leadingVisual={Mail} type="email" autoComplete="email" />
              </FormControl>
              <FormControl>
                <FormControl.Label>Phone</FormControl.Label>
                <TextInput leadingVisual={Phone} type="tel" autoComplete="tel" />
              </FormControl>
            </div>
          </CodeExample>
          <DocsTable
            columns={['Field', 'type', 'autoComplete', 'Icon']}
            rows={[
              ['Username', c('text'), c('username'), c('User')],
              ['Email', c('email'), c('email'), c('Mail')],
              ['Phone', c('tel'), c('tel'), c('Phone')],
              ['Password', c('password'), c('current-password'), 'PasswordInput'],
            ]}
          />
        </DocsSubsection>

        <DocsSubsection id="loading" title="In a loading state">
          <p>
            {c('loading')} shows a spinner that takes the place of a visual, so the layout does not move. By default it is at
            the end, or at the start if there is a {c('leadingVisual')}. The spinner is not read: {c('loaderText')} is, so say
            what is loading.
          </p>
          <CodeExample
            imports={["import { Search } from 'lucide-react'", TEXT_INPUT, FORM_CONTROL]}
            name="LoadingTextInput"
            code={`<FormControl>
  <FormControl.Label>Project name</FormControl.Label>
  <TextInput loading loaderText="Checking the name" defaultValue="breu-ui" />
</FormControl>

<FormControl>
  <FormControl.Label>Search</FormControl.Label>
  <TextInput loading loaderText="Searching" leadingVisual={Search} defaultValue="breu" />
</FormControl>`}
          >
            <div style={{ display: 'grid', gap: '1rem', width: '100%', maxWidth: '20rem' }}>
              <FormControl>
                <FormControl.Label>Project name</FormControl.Label>
                <TextInput loading loaderText="Checking the name" defaultValue="breu-ui" />
              </FormControl>
              <FormControl>
                <FormControl.Label>Search</FormControl.Label>
                <TextInput loading loaderText="Searching" leadingVisual={Search} defaultValue="breu" />
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="disabled" title="Disabled">
          <p>{c('disabled')} on the FormControl turns off the field inside it.</p>
          <CodeExample
            imports={[TEXT_INPUT, FORM_CONTROL]}
            name="DisabledTextInput"
            code={`<FormControl disabled>
  <FormControl.Label>Name</FormControl.Label>
  <TextInput defaultValue="Mona Lisa" />
</FormControl>`}
          >
            <FormControl disabled>
              <FormControl.Label>Name</FormControl.Label>
              <TextInput defaultValue="Mona Lisa" />
            </FormControl>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="textinput" title="TextInput">
          <p>Besides these, it takes the attributes of an {c('input')}, like {c('placeholder')}, {c('type')} and {c('autoComplete')}.</p>
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('controlSize'), c("'sm' | 'md' | 'lg' | 'xl'"), c("'md'"), 'Height and text, from the scale of controls.'],
              [c('monospace'), c('boolean'), c('false'), 'Monospaced font, for code-like values.'],
              [c('leadingVisual'), c('ComponentType | string'), '–', 'An icon or a short text at the start, inside the field. It is decorative.'],
              [c('trailingVisual'), c('ComponentType | string'), '–', 'The same, at the end.'],
              [c('trailingAction'), c('ReactElement'), '–', 'A button at the end that acts on the field. Use TextInput.Action.'],
              [c('loading'), c('boolean'), c('false'), 'Shows a spinner in place of a visual.'],
              [c('loaderPosition'), c("'auto' | 'leading' | 'trailing'"), c("'auto'"), 'Where the spinner goes. Auto: at the end, or at the start with a leadingVisual.'],
              [c('loaderText'), c('string'), c("'Loading'"), 'What a screen reader says while loading. Say what is loading.'],
              [c('validationStatus'), c("'error' | 'success'"), '–', 'Only sets aria-invalid. For the message, use FormControl.Validation.'],
              [c('ref'), c('Ref<HTMLInputElement>'), '–', 'A ref to the input.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="textinput-action" title="TextInput.Action">
          <p>It is an IconButton in the ghost variant, small. It takes the props of an IconButton, without the variant and the size.</p>
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('icon'), c('ComponentType'), 'Required', 'The icon of the button.'],
              [c('aria-label'), c('string'), 'Required', 'The name of the action. It is also the tip.'],
              [c('onClick'), c('(event) => void'), '–', 'Called when the button is clicked.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
