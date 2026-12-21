import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, screen, waitFor } from 'storybook/test'
import { isReachable, scrollBox } from '../../../stories/layers.ts'
import { Button } from '../Button/Button.tsx'
import { Select } from './Select.tsx'

const meta = {
  title: 'Tests/Select',
  component: Select,
  args: {
    'aria-label': 'Category',
    defaultValue: 'food',
    onChange: fn(),
    children: (
      <>
        <Select.Option value="food">Food</Select.Option>
        <Select.Option value="housing" disabled>Housing</Select.Option>
        <Select.Option value="health">Health</Select.Option>
        <Select.Option value="transport">Transport</Select.Option>
      </>
    ),
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: '16rem' }}>
        <Story />
        <Button>Outside</Button>
      </div>
    ),
  ],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

/** A opção ativa: o foco fica no botão, que aponta para ela. */
const active = (select: HTMLElement) => document.getElementById(select.getAttribute('aria-activedescendant') ?? '')

export const MouseChooses: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole('combobox', { name: 'Category' })
    await userEvent.click(select)
    await expect(select).toHaveAttribute('aria-expanded', 'true')
    await expect(screen.getByRole('option', { name: 'Food' })).toHaveAttribute('aria-selected', 'true')
    await userEvent.click(screen.getByRole('option', { name: 'Health' }))
    await expect(args.onChange).toHaveBeenCalledTimes(1)
    await expect(args.onChange).toHaveBeenCalledWith('health')
    await expect(select).toHaveAttribute('aria-expanded', 'false')
    await expect(select.querySelector('.select__value > :first-child')).toHaveTextContent('Health')
    await expect(select).toHaveFocus()
  },
}

export const KeyboardChooses: Story = {
  play: async ({ args, canvas, userEvent, step }) => {
    const select = canvas.getByRole('combobox', { name: 'Category' })
    select.focus()
    await step('The arrow opens it on the current option', async () => {
      await userEvent.keyboard('{ArrowDown}')
      await waitFor(() => expect(screen.getByRole('listbox')).toBeVisible())
      await expect(active(select)).toHaveTextContent('Food')
    })
    await step('Moving skips the disabled option and stops at the ends', async () => {
      await userEvent.keyboard('{ArrowDown}')
      await expect(active(select)).toHaveTextContent('Health')
      await userEvent.keyboard('{End}{ArrowDown}')
      await expect(active(select)).toHaveTextContent('Transport')
      await userEvent.keyboard('{Home}{ArrowUp}')
      await expect(active(select)).toHaveTextContent('Food')
    })
    await step('Enter chooses, and focus never leaves the button', async () => {
      await expect(args.onChange).not.toHaveBeenCalled()
      await userEvent.keyboard('{ArrowDown}{Enter}')
      await expect(args.onChange).toHaveBeenCalledTimes(1)
      await expect(args.onChange).toHaveBeenCalledWith('health')
      await expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
      await expect(select).toHaveFocus()
    })
  },
}

export const TypingFindsAnOption: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole('combobox', { name: 'Category' })
    select.focus()
    await userEvent.keyboard('t')
    await expect(select).toHaveAttribute('aria-expanded', 'true')
    await expect(active(select)).toHaveTextContent('Transport')
    // "Housing" está desligada: o H vai direto para a próxima.
    await userEvent.keyboard('h')
    await expect(active(select)).toHaveTextContent('Health')
    await expect(args.onChange).not.toHaveBeenCalled()
  },
}

export const EscapeKeepsTheValue: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole('combobox', { name: 'Category' })
    await userEvent.click(select)
    await userEvent.keyboard('{End}{Escape}')
    await expect(select).toHaveAttribute('aria-expanded', 'false')
    await expect(select).not.toHaveAttribute('aria-activedescendant')
    await expect(select).toHaveFocus()
    await expect(args.onChange).not.toHaveBeenCalled()
  },
}

export const ClickOutsideCloses: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole('combobox', { name: 'Category' })
    await userEvent.click(select)
    await expect(select).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(canvas.getByRole('button', { name: 'Outside' }))
    await expect(select).toHaveAttribute('aria-expanded', 'false')
    await expect(args.onChange).not.toHaveBeenCalled()
  },
}

export const DisabledOptionCannotBeChosen: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Category' }))
    const housing = screen.getByRole('option', { name: 'Housing' })
    await expect(housing).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(housing)
    await expect(args.onChange).not.toHaveBeenCalled()
    await waitFor(() => expect(screen.getByRole('listbox')).toBeVisible())
  },
}

export const DisabledSelectDoesNotOpen: Story = {
  args: { disabled: true },
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByRole('combobox', { name: 'Category' })
    await expect(select).toBeDisabled()
    await userEvent.click(select)
    await expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  },
}

/** With a `name`, the value goes along when the form is sent. */
export const SendsItsValueInAForm: Story = {
  args: { name: 'category' },
  render: (args) => (
    <form>
      <Select {...args} />
    </form>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const value = () => new FormData(canvasElement.querySelector('form')!).get('category')
    await expect(value()).toBe('food')
    await userEvent.click(canvas.getByRole('combobox', { name: 'Category' }))
    await userEvent.keyboard('{End}{Enter}')
    await expect(value()).toBe('transport')
  },
}

/** Inside a container that scrolls, like a table, the list is not cut by its edge: every option can be clicked. */
export const ListIsNotCutByAScrollingContainer: Story = {
  decorators: [(Story) => <div style={scrollBox}><Story /></div>],
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Category' }))
    const last = await screen.findByRole('option', { name: 'Transport' })
    await waitFor(() => expect(isReachable(last)).toBe(true))
    await userEvent.click(last)
    await expect(args.onChange).toHaveBeenCalledWith('transport')
  },
}

/** When the container scrolls with the list open, the list moves with the field and keeps its distance. */
export const ListFollowsTheFieldWhenTheContainerScrolls: Story = {
  decorators: [
    (Story) => (
      <div style={{ height: '8rem', overflow: 'auto' }} data-testid="scroller">
        <div style={{ paddingBlock: '2rem 20rem' }}>
          <Story />
        </div>
      </div>
    ),
  ],
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByRole('combobox', { name: 'Category' })
    await userEvent.click(select)
    const list = await screen.findByRole('listbox')
    const gap = () => list.getBoundingClientRect().top - select.getBoundingClientRect().bottom
    // A entrada da lista desliza: mede depois que ela termina.
    await Promise.all(list.getAnimations().map((animation) => animation.finished))
    const before = gap()
    canvas.getByTestId('scroller').scrollTop = 24
    await waitFor(() => expect(Math.abs(gap() - before)).toBeLessThan(1))
    await expect(select.getBoundingClientRect().top).toBeLessThan(list.getBoundingClientRect().top)
  },
}

/** The list is at least as wide as the field, even when the options are short. */
export const ListIsAtLeastAsWideAsTheField: Story = {
  args: { block: true },
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByRole('combobox', { name: 'Category' })
    await userEvent.click(select)
    const list = await screen.findByRole('listbox')
    await waitFor(() => expect(list.getBoundingClientRect().width).toBeGreaterThanOrEqual(select.getBoundingClientRect().width - 1))
  },
}

/** Near the bottom of the window, the list opens above the field instead of running off the screen. */
export const ListOpensAboveWhenThereIsNoRoomBelow: Story = {
  decorators: [(Story) => <div style={{ paddingTop: 'calc(100vh - 4rem)' }}><Story /></div>],
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByRole('combobox', { name: 'Category' })
    select.scrollIntoView({ block: 'end' })
    await userEvent.click(select)
    const list = await screen.findByRole('listbox')
    await waitFor(() => expect(list.getBoundingClientRect().bottom).toBeLessThanOrEqual(select.getBoundingClientRect().top))
    await expect(isReachable(screen.getByRole('option', { name: 'Transport' }))).toBe(true)
  },
}
