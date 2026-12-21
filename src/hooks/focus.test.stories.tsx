import type { Meta, StoryObj } from '@storybook/react-vite'
import { useRef, useState } from 'react'
import { expect, waitFor } from 'storybook/test'
import { Button } from '../components/atoms/Button/Button.tsx'
import { useFocusTrap } from './useFocusTrap.ts'
import { useFocusZone, type FocusZoneOptions } from './useFocusZone.ts'

const meta = { title: 'Tests/Hooks/Focus' } satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

type TrapProps = { initial?: boolean; empty?: boolean; restore?: boolean; back?: boolean }

function Trapped({ initial, empty, restore, back, backRef, onClose }: TrapProps & { backRef: React.RefObject<HTMLButtonElement | null>; onClose: () => void }) {
  const area = useRef<HTMLDivElement>(null)
  const second = useRef<HTMLButtonElement>(null)
  useFocusTrap(area, {
    initialFocusRef: initial ? second : undefined,
    returnFocusRef: back ? backRef : undefined,
    restoreFocus: restore,
  })
  return (
    <div ref={area} role="group" aria-label="Trap" tabIndex={-1}>
      {empty ? (
        'Nothing to focus'
      ) : (
        <>
          <Button>First</Button>
          <Button ref={second}>Second</Button>
          <Button onClick={onClose}>Close</Button>
        </>
      )}
    </div>
  )
}

function TrapExample(props: TrapProps) {
  const [open, setOpen] = useState(false)
  const other = useRef<HTMLButtonElement>(null)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Button ref={other}>Outside</Button>
      <div data-overlay-layer="">
        <Button>In a layer above</Button>
      </div>
      {open && <Trapped {...props} backRef={other} onClose={() => setOpen(false)} />}
    </>
  )
}

export const TrapTakesFocusToTheFirstItem: Story = {
  render: () => <TrapExample />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await waitFor(() => expect(canvas.getByRole('button', { name: 'First' })).toHaveFocus())
  },
}

export const TrapCanStartOnAnotherItem: Story = {
  render: () => <TrapExample initial />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Second' })).toHaveFocus())
  },
}

export const TrapTurnsAroundWithTab: Story = {
  render: () => <TrapExample />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    const first = canvas.getByRole('button', { name: 'First' })
    const last = canvas.getByRole('button', { name: 'Close' })
    await waitFor(() => expect(first).toHaveFocus())
    await userEvent.tab({ shift: true })
    await expect(last).toHaveFocus()
    await userEvent.tab()
    await expect(first).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Second' })).toHaveFocus()
  },
}

export const TrapBringsBackAFocusThatEscapes: Story = {
  render: () => <TrapExample />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await waitFor(() => expect(canvas.getByRole('button', { name: 'First' })).toHaveFocus())
    canvas.getByRole('button', { name: 'Outside' }).focus()
    await expect(canvas.getByRole('button', { name: 'First' })).toHaveFocus()
  },
}

export const TrapLeavesALayerAboveAlone: Story = {
  render: () => <TrapExample />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await waitFor(() => expect(canvas.getByRole('button', { name: 'First' })).toHaveFocus())
    canvas.getByRole('button', { name: 'In a layer above' }).focus()
    await expect(canvas.getByRole('button', { name: 'In a layer above' })).toHaveFocus()
    // O Tab seguinte volta para dentro.
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'First' })).toHaveFocus()
  },
}

export const TrapWithNothingInsideHoldsFocusItself: Story = {
  render: () => <TrapExample empty />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await waitFor(() => expect(canvas.getByRole('group', { name: 'Trap' })).toHaveFocus())
    await userEvent.tab()
    await expect(canvas.getByRole('group', { name: 'Trap' })).toHaveFocus()
  },
}

export const TrapReturnsFocusWhenItEnds: Story = {
  render: () => <TrapExample />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Open' })).toHaveFocus())
    // Sem a armadilha, o foco anda livre.
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Outside' })).toHaveFocus()
  },
}

export const TrapCanReturnFocusElsewhere: Story = {
  render: () => <TrapExample back />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Outside' })).toHaveFocus())
  },
}

export const TrapCanLeaveFocusToYou: Story = {
  render: () => <TrapExample restore={false} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(canvas.queryByRole('group', { name: 'Trap' })).not.toBeInTheDocument())
    await expect(canvas.getByRole('button', { name: 'Open' })).not.toHaveFocus()
  },
}

function Zone({ rtl, current, ...options }: FocusZoneOptions & { rtl?: boolean; current?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useFocusZone(ref, options)
  return (
    <>
      <Button>Before</Button>
      <div ref={ref} role="toolbar" aria-label="Zone" dir={rtl ? 'rtl' : undefined}>
        {['One', 'Two', 'Three', 'Four'].map((name) => (
          <Button key={name} disabled={name === 'Two'} aria-current={name === current || undefined}>
            {name}
          </Button>
        ))}
      </div>
      <Button>After</Button>
    </>
  )
}

export const ZoneIsASingleTabStop: Story = {
  render: () => <Zone />,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'Before' }).focus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'One' })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'After' })).toHaveFocus()
  },
}

export const ZoneArrowsSkipDisabledItemsAndTurnAround: Story = {
  render: () => <Zone />,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'One' }).focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Three' })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}{ArrowDown}')
    await expect(canvas.getByRole('button', { name: 'One' })).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('button', { name: 'Four' })).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(canvas.getByRole('button', { name: 'Three' })).toHaveFocus()
  },
}

export const ZoneRemembersTheLastItem: Story = {
  render: () => <Zone />,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'One' }).focus()
    await userEvent.keyboard('{ArrowRight}')
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'After' })).toHaveFocus()
    await userEvent.tab({ shift: true })
    await expect(canvas.getByRole('button', { name: 'Three' })).toHaveFocus()
  },
}

export const ZoneHomeAndEnd: Story = {
  render: () => <Zone />,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'Three' }).focus()
    await userEvent.keyboard('{End}')
    await expect(canvas.getByRole('button', { name: 'Four' })).toHaveFocus()
    await userEvent.keyboard('{Home}')
    await expect(canvas.getByRole('button', { name: 'One' })).toHaveFocus()
  },
}

export const ZoneCanStopAtTheEnds: Story = {
  render: () => <Zone wrap={false} />,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'Four' }).focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Four' })).toHaveFocus()
    canvas.getByRole('button', { name: 'One' }).focus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('button', { name: 'One' })).toHaveFocus()
  },
}

export const ZoneVerticalIgnoresTheOtherArrows: Story = {
  render: () => <Zone direction="vertical" />,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'One' }).focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'One' })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(canvas.getByRole('button', { name: 'Three' })).toHaveFocus()
  },
}

export const ZoneHorizontalIgnoresTheOtherArrows: Story = {
  render: () => <Zone direction="horizontal" />,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'One' }).focus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(canvas.getByRole('button', { name: 'One' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Three' })).toHaveFocus()
  },
}

export const ZoneFollowsTheReadingDirection: Story = {
  render: () => <Zone rtl />,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'One' }).focus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('button', { name: 'Three' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'One' })).toHaveFocus()
  },
}

export const ZoneStartsOnTheCurrentItem: Story = {
  render: () => <Zone current="Three" />,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'Before' }).focus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Three' })).toHaveFocus()
  },
}

export const ZoneCanBeTurnedOff: Story = {
  render: () => <Zone enabled={false} />,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'One' }).focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'One' })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Three' })).toHaveFocus()
  },
}
