import type { Meta, StoryObj } from '@storybook/react-vite'
import { KeyRound } from 'lucide-react'
import { useState, type ComponentProps } from 'react'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'
import { FormControl } from '../FormControl/FormControl.tsx'
import { PasswordInput } from './PasswordInput.tsx'

const meta = {
  title: 'Molecules/PasswordInput',
  component: PasswordInput,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Appearance', 'controlSize', 'leadingVisual', 'monospace'),
    inCategory('Behavior', 'autoComplete', 'name', 'onChange', 'capsLockWarning'),
    inCategory('Accessibility', 'aria-label', 'aria-describedby', 'aria-invalid'),
    inCategory('State', 'value', 'defaultValue', 'validationStatus', 'disabled', 'required'),
    noControl('onChange'),
  ),
  args: { 'aria-label': 'Password', autoComplete: 'current-password' },
  decorators: [(Story) => <div style={{ width: '20rem' }}><Story /></div>],
} satisfies Meta<typeof PasswordInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

function NewPasswordField(args: ComponentProps<typeof PasswordInput>) {
  const [password, setPassword] = useState('')
  return (
    <FormControl required>
      <FormControl.Label>New password</FormControl.Label>
      <PasswordInput {...args} value={password} onChange={(event) => setPassword(event.target.value)} />
      <FormControl.Caption>Use at least 12 characters.</FormControl.Caption>
      {password.length >= 12 && <FormControl.Validation variant="success">The password is long enough.</FormControl.Validation>}
    </FormControl>
  )
}

/** The rule is in the caption from the start. At 12 characters the field turns green and says so. */
export const WithAFormControl: Story = {
  args: { 'aria-label': undefined, autoComplete: 'new-password' },
  render: (args) => <NewPasswordField {...args} />,
}

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <PasswordInput key={size} {...args} aria-label={`Password ${size}`} controlSize={size} defaultValue="secret" />
      ))}
    </div>
  ),
}

export const CustomIcon: Story = { args: { leadingVisual: KeyRound } }
export const Invalid: Story = { args: { validationStatus: 'error', defaultValue: 'abc' } }
export const Disabled: Story = { args: { disabled: true, defaultValue: 'secret' } }

// Só diz "não conferem" depois que a pessoa sai do campo: avisar a cada letra atrapalha.
function ConfirmPasswordFields() {
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [left, setLeft] = useState(false)
  const match = confirm !== '' && confirm === password
  const mismatch = left && confirm !== '' && !match
  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <FormControl required>
        <FormControl.Label>New password</FormControl.Label>
        <PasswordInput autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </FormControl>
      <FormControl required>
        <FormControl.Label>Confirm password</FormControl.Label>
        <PasswordInput
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => {
            setConfirm(e.target.value)
            setLeft(false)
          }}
          onBlur={() => setLeft(true)}
        />
        {match && <FormControl.Validation variant="success">The passwords match.</FormControl.Validation>}
        {mismatch && <FormControl.Validation variant="danger">The passwords do not match.</FormControl.Validation>}
      </FormControl>
    </div>
  )
}

/** Two fields: the second turns green when it matches the first, and red if it does not once the person leaves it. */
export const ConfirmPassword: Story = {
  args: { 'aria-label': undefined },
  render: () => <ConfirmPasswordFields />,
}
