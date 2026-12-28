import type { Meta, StoryObj } from '@storybook/react-vite'
import { KeyRound } from 'lucide-react'
import { expect, fn } from 'storybook/test'
import { FormControl } from '../FormControl/FormControl.tsx'
import { PasswordInput } from './PasswordInput.tsx'
import { ConfirmPassword, WithAFormControl } from './PasswordInput.stories.tsx'

const meta = { title: 'Tests/PasswordInput', component: PasswordInput, args: { 'aria-label': 'Password' } } satisfies Meta<typeof PasswordInput>

export default meta
type Story = StoryObj<typeof meta>

export const StartsHidden: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Password')).toHaveAttribute('type', 'password')
    await expect(canvas.getByRole('button', { name: 'Show password' })).toHaveAttribute('aria-pressed', 'false')
  },
}

export const TheButtonShowsAndHidesThePassword: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByLabelText('Password')
    const button = canvas.getByRole('button', { name: 'Show password' })
    await userEvent.type(field, 'cofre-123')
    await userEvent.click(button)
    await expect(field).toHaveAttribute('type', 'text')
    await expect(field).toHaveValue('cofre-123')
    await expect(button).toHaveAttribute('aria-pressed', 'true')
    // O nome do botão não muda: quem lê a tela ouve só o estado (pressionado ou não).
    await expect(canvas.getByRole('button', { name: 'Show password' })).toBe(button)
    await userEvent.click(button)
    await expect(field).toHaveAttribute('type', 'password')
    await expect(field).toHaveValue('cofre-123')
    await expect(button).toHaveAttribute('aria-pressed', 'false')
    await expect(button).toHaveFocus()
  },
}

export const TheKeyboardTogglesIt: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByLabelText('Password')).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Show password' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByLabelText('Password')).toHaveAttribute('type', 'text')
  },
}

export const HasALockByDefault: Story = {
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.lucide-lock')).toBeInTheDocument()
  },
}

export const TheLeadingIconCanBeReplaced: Story = {
  args: { leadingVisual: KeyRound },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.lucide-key-round')).toBeInTheDocument()
    await expect(canvasElement.querySelector('.lucide-lock')).not.toBeInTheDocument()
  },
}

export const DisabledDisablesTheButtonToo: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Password')).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Show password' })).toBeDisabled()
  },
}

/** Inside a FormControl, the label names the field and a disabled control disables the button as well. */
export const WorksInsideAFormControl: Story = {
  render: () => (
    <FormControl disabled>
      <FormControl.Label>Account password</FormControl.Label>
      <PasswordInput />
    </FormControl>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Account password')).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Show password' })).toBeDisabled()
  },
}

export const ConfirmingThePasswordShowsSuccessOrError: Story = {
  render: ConfirmPassword.render,
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByLabelText(/New password/, { selector: 'input' })
    const second = canvas.getByLabelText(/Confirm password/, { selector: 'input' })
    await userEvent.type(first, 'cofre-seguro-12')
    // Nada de aviso enquanto a pessoa ainda digita.
    await userEvent.type(second, 'cofre-seg')
    await expect(canvas.queryByText(/The passwords/)).not.toBeInTheDocument()
    await expect(second).not.toHaveAttribute('aria-invalid', 'true')
    // Ao sair do campo sem bater, vira erro.
    await userEvent.tab()
    await userEvent.tab()
    await expect(canvas.getByText('The passwords do not match.')).toBeInTheDocument()
    await expect(second).toHaveAttribute('aria-invalid', 'true')
    // Ao completar certo, vira sucesso.
    await userEvent.type(second, 'uro-12')
    await expect(canvas.getByText('The passwords match.')).toBeInTheDocument()
    await expect(second).not.toHaveAttribute('aria-invalid', 'true')
    await expect(second).toHaveAttribute('data-validation', 'success')
    // Mudar a primeira depois desfaz o sucesso.
    await userEvent.type(first, 'x')
    await expect(canvas.queryByText('The passwords match.')).not.toBeInTheDocument()
  },
}

export const WarnsWhenCapsLockIsOn: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByLabelText('Password')
    await userEvent.click(field)
    await expect(canvas.getByRole('status')).toBeEmptyDOMElement()
    await userEvent.keyboard('{CapsLock}a')
    await expect(canvas.getByRole('status')).toHaveTextContent('Caps Lock is on')
    // A mensagem visível não é lida duas vezes: só a região de status fala.
    await expect(canvas.getAllByText('Caps Lock is on')).toHaveLength(2)
    await userEvent.keyboard('{CapsLock}b')
    await expect(canvas.getByRole('status')).toBeEmptyDOMElement()
    await expect(canvas.queryByText('Caps Lock is on')).not.toBeInTheDocument()
  },
}

export const TheCapsLockWarningGoesAwayWhenTheFieldLosesFocus: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByLabelText('Password'))
    await userEvent.keyboard('{CapsLock}a')
    await expect(canvas.getByRole('status')).toHaveTextContent('Caps Lock is on')
    await userEvent.tab()
    await userEvent.tab()
    await expect(canvas.getByRole('status')).toBeEmptyDOMElement()
  },
}

export const NoWarningWhileThePasswordIsShown: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show password' }))
    await userEvent.click(canvas.getByLabelText('Password'))
    await userEvent.keyboard('{CapsLock}a')
    await expect(canvas.getByRole('status')).toBeEmptyDOMElement()
  },
}

export const TheCapsLockWarningCanBeTurnedOff: Story = {
  args: { capsLockWarning: false },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByLabelText('Password'))
    await userEvent.keyboard('{CapsLock}a')
    await expect(canvas.queryByRole('status')).not.toBeInTheDocument()
    await expect(canvas.queryByText('Caps Lock is on')).not.toBeInTheDocument()
  },
}

export const KeepsTheKeyboardHandlersOfTheCaller: Story = {
  args: { onKeyDown: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(canvas.getByLabelText('Password'), 'a')
    await expect(args.onKeyDown).toHaveBeenCalled()
  },
}

export const TurnsGreenAtTwelveCharacters: Story = {
  args: WithAFormControl.args,
  render: WithAFormControl.render,
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByLabelText(/New password/, { selector: 'input' })
    await userEvent.type(field, 'onze-letras')
    await expect(field).toHaveValue('onze-letras')
    await expect(canvas.queryByText('The password is long enough.')).not.toBeInTheDocument()
    await expect(field).not.toHaveAttribute('data-validation')
    await userEvent.type(field, '1')
    await expect(canvas.getByText('The password is long enough.')).toBeInTheDocument()
    await expect(field).toHaveAttribute('data-validation', 'success')
    // A regra continua visível, e apagar uma letra desfaz o verde.
    await expect(canvas.getByText('Use at least 12 characters.')).toBeInTheDocument()
    await userEvent.type(field, '{Backspace}')
    await expect(canvas.queryByText('The password is long enough.')).not.toBeInTheDocument()
  },
}
