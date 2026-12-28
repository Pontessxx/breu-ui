import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { WithAField } from './PasswordRules.stories.tsx'
import { PasswordRules, type PasswordRule } from './PasswordRules.tsx'

const rules: PasswordRule[] = [
  { label: 'At least 8 characters', test: (value) => value.length >= 8 },
  { label: 'A number', test: (value) => /\d/.test(value) },
  { label: 'An uppercase letter', test: (value) => /\p{Lu}/u.test(value) },
]

const meta = { title: 'Tests/PasswordRules', component: PasswordRules, args: { value: '', rules } } satisfies Meta<typeof PasswordRules>

export default meta
type Story = StoryObj<typeof meta>

export const ListsEveryRuleAsAnItemOfANamedList: Story = {
  play: async ({ canvas }) => {
    const list = canvas.getByRole('list', { name: 'Password requirements' })
    await expect(within(list).getAllByRole('listitem')).toHaveLength(3)
  },
}

export const SaysInTextWhichRulesAreMetAndWhichAreNot: Story = {
  args: { value: 'Cofre-seguro' },
  play: async ({ canvas }) => {
    const [length, number, upper] = canvas.getAllByRole('listitem')
    await expect(length).toHaveTextContent('At least 8 characters, met')
    await expect(number).toHaveTextContent('A number, not met')
    await expect(upper).toHaveTextContent('An uppercase letter, met')
  },
}

export const NothingIsMetOnAnEmptyValue: Story = {
  play: async ({ canvas }) => {
    for (const item of canvas.getAllByRole('listitem')) await expect(item).toHaveTextContent('not met')
    await expect(canvas.getByRole('status')).toHaveTextContent('0 of 3 requirements met')
  },
}

export const CountsTheMetRulesInTheStatus: Story = {
  args: { value: 'Cofre-seguro-2' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('3 of 3 requirements met')
  },
}

export const PendingRulesAreNeutralUnlessInvalid: Story = {
  args: { value: 'a' },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.password-rules__item--pending')).toBeInTheDocument()
    await expect(canvasElement.querySelector('.password-rules__item--invalid')).not.toBeInTheDocument()
  },
}

export const InvalidMarksOnlyThePendingRules: Story = {
  args: { value: 'Cofre', invalid: true },
  play: async ({ canvasElement }) => {
    // "Cofre" cumpre só a maiúscula: as outras duas pendentes ficam em erro.
    await expect(canvasElement.querySelectorAll('.password-rules__item--invalid')).toHaveLength(2)
    await expect(canvasElement.querySelectorAll('.password-rules__item--met')).toHaveLength(1)
  },
}

export const TheLabelNamesTheList: Story = {
  args: { label: 'Your password needs:' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('list', { name: 'Your password needs:' })).toBeInTheDocument()
  },
}

export const DecorationIsHiddenFromAssistiveTechnology: Story = {
  play: async ({ canvasElement }) => {
    const icons = canvasElement.querySelectorAll('.password-rules__icon')
    await expect(icons).toHaveLength(3)
    for (const icon of icons) await expect(icon).toHaveAttribute('aria-hidden', 'true')
  },
}

export const DescribesTheFieldThatPointsToIt: Story = {
  ...WithAField,
  play: async ({ canvas }) => {
    const field = canvas.getByLabelText(/New password/, { selector: 'input' })
    await expect(field).toHaveAccessibleDescription(/At least 8 characters\s*,\s*not met/)
    await expect(field).toHaveAccessibleDescription(/An uppercase letter\s*,\s*met/)
  },
}

export const FollowsTheFieldWhileTyping: Story = {
  render: WithAField.render,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const field = canvas.getByLabelText(/New password/, { selector: 'input' })
    // O campo tem a própria região (Caps Lock): esta é a das regras. Começa com "Cofre2": 3 de 4.
    const status = canvasElement.querySelector('.password-rules__status')!
    await expect(status).toHaveTextContent('3 of 4 requirements met')
    await userEvent.type(field, 'xy')
    await expect(status).toHaveTextContent('4 of 4 requirements met')
    await userEvent.clear(field)
    await expect(status).toHaveTextContent('0 of 4 requirements met')
  },
}
