import type { Meta, StoryObj } from '@storybook/react-vite'
import { useRef, useState } from 'react'
import { expect, fn, spyOn, waitFor } from 'storybook/test'
import { Button } from '../components/atoms/Button/Button.tsx'
import { TextInput } from '../components/atoms/TextInput/TextInput.tsx'
import { useDebouncedValue } from './useDebouncedValue.ts'
import { useInterval } from './useInterval.ts'
import { useOnlineStatus } from './useOnlineStatus.ts'
import { usePrevious } from './usePrevious.ts'
import { useResizeObserver } from './useResizeObserver.ts'

const meta = { title: 'Tests/Hooks/Time and change' } satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const wait = (time: number) => new Promise((resolve) => setTimeout(resolve, time))

function Debounced() {
  const [text, setText] = useState('a')
  return (
    <>
      <TextInput aria-label="Search" value={text} onChange={(event) => setText(event.target.value)} />
      <output>{useDebouncedValue(text, 400)}</output>
    </>
  )
}

export const DebouncedValueWaitsForTheLastLetter: Story = {
  render: () => <Debounced />,
  play: async ({ canvas, userEvent }) => {
    // A primeira vez já vem com o valor, sem espera.
    const status = canvas.getByRole('status')
    await expect(status).toHaveTextContent('a')
    const seen: (string | null)[] = []
    const observer = new MutationObserver(() => seen.push(status.textContent))
    observer.observe(status, { childList: true, characterData: true, subtree: true })
    await userEvent.type(canvas.getByRole('textbox'), 'bcd')
    await waitFor(() => expect(status).toHaveTextContent('abcd'), { timeout: 3000 })
    observer.disconnect()
    // Os valores do meio do caminho nunca saem.
    await expect(seen).toEqual(['abcd'])
  },
}

const onTick = fn()

function Ticking({ paused }: { paused: boolean }) {
  useInterval(onTick, paused ? null : 100)
  return null
}

function Interval() {
  const [paused, setPaused] = useState(false)
  const [shown, setShown] = useState(true)
  return (
    <>
      {shown && <Ticking paused={paused} />}
      <Button onClick={() => setPaused(!paused)}>{paused ? 'Resume' : 'Pause'}</Button>
      <Button onClick={() => setShown(false)}>Leave</Button>
    </>
  )
}

const stopped = async () => {
  const count = onTick.mock.calls.length
  await wait(400)
  await expect(onTick).toHaveBeenCalledTimes(count)
}

export const IntervalRepeatsPausesAndStops: Story = {
  beforeEach: () => void onTick.mockClear(),
  render: () => <Interval />,
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(onTick.mock.calls.length).toBeGreaterThan(2))
    await userEvent.click(canvas.getByRole('button', { name: 'Pause' }))
    await stopped()
    const count = onTick.mock.calls.length
    await userEvent.click(canvas.getByRole('button', { name: 'Resume' }))
    await waitFor(() => expect(onTick.mock.calls.length).toBeGreaterThan(count))
    await userEvent.click(canvas.getByRole('button', { name: 'Leave' }))
    await stopped()
  },
}

function Previous() {
  const [count, setCount] = useState(1)
  const [, redraw] = useState(0)
  return (
    <>
      <output>{String(usePrevious(count))}</output>
      <Button onClick={() => setCount(count + 1)}>Add</Button>
      <Button onClick={() => redraw((n) => n + 1)}>Redraw</Button>
    </>
  )
}

export const PreviousIsTheValueBeforeTheLastChange: Story = {
  render: () => <Previous />,
  play: async ({ canvas, userEvent }) => {
    const status = canvas.getByRole('status')
    await expect(status).toHaveTextContent('undefined')
    await userEvent.click(canvas.getByRole('button', { name: 'Add' }))
    await expect(status).toHaveTextContent('1')
    await userEvent.click(canvas.getByRole('button', { name: 'Redraw' }))
    await expect(status).toHaveTextContent('1')
    await userEvent.click(canvas.getByRole('button', { name: 'Add' }))
    await expect(status).toHaveTextContent('2')
  },
}

const onResize = fn()

function Observed({ width }: { width: string }) {
  const box = useRef<HTMLDivElement>(null)
  useResizeObserver(box, (entry) => onResize(Math.round(entry.contentRect.width)))
  return (
    <div ref={box} style={{ width }}>
      Box
    </div>
  )
}

function Resizable() {
  const [width, setWidth] = useState('10rem')
  return (
    <>
      <Observed width={width} />
      <Button onClick={() => setWidth('20rem')}>Widen</Button>
    </>
  )
}

export const ResizeObserverTellsTheSize: Story = {
  beforeEach: () => void onResize.mockClear(),
  render: () => <Resizable />,
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(onResize).toHaveBeenLastCalledWith(160))
    await userEvent.click(canvas.getByRole('button', { name: 'Widen' }))
    await waitFor(() => expect(onResize).toHaveBeenLastCalledWith(320))
  },
}

const Online = () => <p>{useOnlineStatus() ? 'online' : 'offline'}</p>

function Leaving() {
  const [shown, setShown] = useState(true)
  return (
    <>
      {shown && <Online />}
      <Button onClick={() => setShown(false)}>Leave</Button>
    </>
  )
}

export const OnlineStatusStopsListeningWhenItLeaves: Story = {
  render: () => <Leaving />,
  play: async ({ canvas, userEvent }) => {
    const remove = spyOn(window, 'removeEventListener')
    await userEvent.click(canvas.getByRole('button', { name: 'Leave' }))
    await expect(remove.mock.calls.map(([type]) => type)).toEqual(expect.arrayContaining(['online', 'offline']))
    remove.mockRestore()
  },
}
