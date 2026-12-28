import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { argTypes, inCategory } from '../../../stories/argTypes.ts'
import { FormControl } from '../FormControl/FormControl.tsx'
import { PasswordInput } from '../PasswordInput/PasswordInput.tsx'
import { PasswordRules, type PasswordRule } from './PasswordRules.tsx'

const rules: PasswordRule[] = [
  { label: 'At least 8 characters', test: (value) => value.length >= 8 },
  { label: 'A number', test: (value) => /\d/.test(value) },
  { label: 'An uppercase letter', test: (value) => /\p{Lu}/u.test(value) },
  { label: 'A lowercase letter', test: (value) => /\p{Ll}/u.test(value) },
]

const meta = {
  title: 'Molecules/PasswordRules',
  component: PasswordRules,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'rules', 'label'),
    inCategory('State', 'value', 'invalid'),
    inCategory('Accessibility', 'id'),
  ),
  args: { value: '', rules },
  decorators: [(Story) => <div style={{ width: '20rem' }}><Story /></div>],
} satisfies Meta<typeof PasswordRules>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const SomeRulesMet: Story = { args: { value: 'Cofre2' } }
export const AllRulesMet: Story = { args: { value: 'Cofre-seguro-2' } }
/** Rules still pending turn red, for after the person tried to send the form. */
export const Invalid: Story = { args: { value: 'cofre', invalid: true } }
export const CustomLabel: Story = { args: { label: 'Your password needs:' } }

function WithAFieldDemo() {
  const [password, setPassword] = useState('Cofre2')
  return (
    <div style={{ display: 'grid', gap: '0.75rem' }}>
      <FormControl required>
        <FormControl.Label>New password</FormControl.Label>
        <PasswordInput
          autoComplete="new-password"
          aria-describedby="new-password-rules"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </FormControl>
      <PasswordRules id="new-password-rules" value={password} rules={rules} />
    </div>
  )
}

/** The list sits under the field, and the field points to it with `aria-describedby`. */
export const WithAField: Story = { render: () => <WithAFieldDemo /> }
