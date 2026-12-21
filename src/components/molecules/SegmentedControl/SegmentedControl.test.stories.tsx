import type { Meta, StoryObj } from '@storybook/react-vite'
import { LayoutGrid, List } from 'lucide-react'
import { expect, fn } from 'storybook/test'
import { SegmentedControl } from './SegmentedControl.tsx'
import { wait } from '../../../stories/overflow.ts'

const meta = {
  title: 'Tests/SegmentedControl',
  component: SegmentedControl,
  args: {
    'aria-label': 'Period',
    onChange: fn(),
    children: ['Week', 'Month', 'Year'].map((name) => (
      <SegmentedControl.Button key={name} defaultSelected={name === 'Month'}>
        {name}
      </SegmentedControl.Button>
    )),
  },
} satisfies Meta<typeof SegmentedControl>

export default meta
type Story = StoryObj<typeof meta>

export const ChoosesOne: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: 'Month' })).toHaveAttribute('aria-current', 'true')
    await userEvent.click(canvas.getByRole('button', { name: 'Year' }))
    await expect(args.onChange).toHaveBeenCalledWith(2)
    await expect(canvas.getByRole('button', { name: 'Year' })).toHaveAttribute('aria-current', 'true')
    await expect(canvas.getByRole('button', { name: 'Month' })).toHaveAttribute('aria-current', 'false')
    // Escolher o que já está escolhido não avisa de novo.
    await userEvent.click(canvas.getByRole('button', { name: 'Year' }))
    await expect(args.onChange).toHaveBeenCalledTimes(1)
  },
}

export const ControlledOnlyAsks: Story = {
  args: {
    children: ['Week', 'Month'].map((name) => (
      <SegmentedControl.Button key={name} selected={name === 'Week'}>
        {name}
      </SegmentedControl.Button>
    )),
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Month' }))
    await expect(args.onChange).toHaveBeenCalledWith(1)
    await expect(canvas.getByRole('button', { name: 'Week' })).toHaveAttribute('aria-current', 'true')
  },
}

const onGrid = fn()

export const IconsHaveANameAndTheirOwnClick: Story = {
  beforeEach: () => void onGrid.mockClear(),
  args: {
    'aria-label': 'View',
    children: [
      <SegmentedControl.IconButton key="list" icon={List} aria-label="List" />,
      <SegmentedControl.IconButton key="grid" icon={LayoutGrid} aria-label="Grid" onClick={onGrid} />,
    ],
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Grid' }))
    await expect(onGrid).toHaveBeenCalledTimes(1)
    await expect(args.onChange).toHaveBeenCalledWith(1)
  },
}

// O destaque fica sobre a opção escolhida: compara as variáveis do destaque com a posição dela, em px.
const thumbMatches = (root: HTMLElement) => {
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
  const active = root.querySelector<HTMLElement>('[aria-current="true"]')!
  const style = getComputedStyle(root)
  const x = parseFloat(style.getPropertyValue('--thumb-x')) * rem
  const w = parseFloat(style.getPropertyValue('--thumb-w')) * rem
  return { x: Math.round(x - active.offsetLeft), w: Math.round(w - active.offsetWidth) }
}

const widenedThumb = (fullWidth: boolean): Story => ({
  render: (args) => (
    <div style={{ width: '24rem' }}>
      <SegmentedControl {...args} fullWidth={fullWidth} />
    </div>
  ),
  play: async ({ canvasElement, canvas }) => {
    const root = canvasElement.querySelector<HTMLElement>('.segmented-control')!
    await wait(200)
    await expect(thumbMatches(root)).toEqual({ x: 0, w: 0 })
    // A opção antes da escolhida e a escolhida crescem, como quando a fonte termina de carregar.
    canvas.getByRole('button', { name: 'Week' }).style.paddingInline = '2rem'
    canvas.getByRole('button', { name: 'Month' }).style.paddingInline = '2rem'
    await wait(400)
    await expect(thumbMatches(root)).toEqual({ x: 0, w: 0 })
  },
})

/** The highlight follows the chosen option when the options change width and the control does not. */
export const ThumbFollowsOptionsThatWiden = widenedThumb(false)
export const ThumbFollowsOptionsThatWidenFullWidth = widenedThumb(true)
