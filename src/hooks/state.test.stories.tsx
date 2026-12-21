import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, fn, spyOn, waitFor } from 'storybook/test'
import { Button } from '../components/atoms/Button/Button.tsx'
import { useCopyToClipboard } from './useCopyToClipboard.ts'
import { useDisclosure, type DisclosureOptions } from './useDisclosure.ts'
import { useLocalStorage } from './useLocalStorage.ts'
import { useOnlineStatus } from './useOnlineStatus.ts'
import { buildPageItems, usePagination, type PaginationOptions } from './usePagination.ts'
import { useSafeTimeout } from './useSafeTimeout.ts'
import { useSelection } from './useSelection.ts'

const meta = { title: 'Tests/Hooks/State' } satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const wait = (time: number) => new Promise((resolve) => setTimeout(resolve, time))

// ---------------------------------------------------------------- useLocalStorage

const KEY = 'breu-test-count'

function Stored({ name }: { name: string }) {
  const [count, setCount, remove] = useLocalStorage(KEY, 5)
  return (
    <div role="group" aria-label={name}>
      <output>{count}</output>
      <Button onClick={() => setCount((current) => current + 1)}>Add</Button>
      <Button onClick={() => setCount(100)}>Set 100</Button>
      <Button onClick={remove}>Remove</Button>
    </div>
  )
}

const cleanStorage = () => {
  localStorage.removeItem(KEY)
  return () => localStorage.removeItem(KEY)
}

export const StorageKeepsTheValue: Story = {
  beforeEach: cleanStorage,
  render: () => <Stored name="A" />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('5')
    await userEvent.click(canvas.getByRole('button', { name: 'Add' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('6')
    await expect(localStorage.getItem(KEY)).toBe('6')
    await userEvent.click(canvas.getByRole('button', { name: 'Set 100' }))
    await expect(localStorage.getItem(KEY)).toBe('100')
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('5')
    await expect(localStorage.getItem(KEY)).toBeNull()
  },
}

export const StorageStartsFromWhatWasSaved: Story = {
  beforeEach: () => {
    const clean = cleanStorage()
    localStorage.setItem(KEY, '42')
    return clean
  },
  render: () => <Stored name="A" />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('42')
  },
}

export const StorageIsTheSameEverywhereOnThePage: Story = {
  beforeEach: cleanStorage,
  render: () => (
    <>
      <Stored name="A" />
      <Stored name="B" />
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getAllByRole('button', { name: 'Add' })[0])
    for (const output of canvas.getAllByRole('status')) await expect(output).toHaveTextContent('6')
  },
}

export const StorageFollowsOtherTabs: Story = {
  beforeEach: cleanStorage,
  render: () => <Stored name="A" />,
  play: async ({ canvas }) => {
    localStorage.setItem(KEY, '77')
    window.dispatchEvent(new StorageEvent('storage', { key: KEY }))
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('77'))
  },
}

export const StorageWithAnInvalidValueUsesTheInitialOne: Story = {
  beforeEach: () => {
    const clean = cleanStorage()
    localStorage.setItem(KEY, '{broken')
    return clean
  },
  render: () => <Stored name="A" />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('5')
    await userEvent.click(canvas.getByRole('button', { name: 'Add' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('6')
  },
}

export const StorageDeniedStillWorksOnThePage: Story = {
  beforeEach: () => {
    // Só a chave do teste é negada: o Storybook usa o armazenamento também.
    const original = { getItem: Storage.prototype.getItem, setItem: Storage.prototype.setItem, removeItem: Storage.prototype.removeItem }
    const deny = (key: string) => {
      if (key === KEY) throw new DOMException('Denied', 'SecurityError')
    }
    Storage.prototype.getItem = function (key) {
      deny(key)
      return original.getItem.call(this, key)
    }
    Storage.prototype.setItem = function (key, value) {
      deny(key)
      original.setItem.call(this, key, value)
    }
    Storage.prototype.removeItem = function (key) {
      deny(key)
      original.removeItem.call(this, key)
    }
    return () => void Object.assign(Storage.prototype, original)
  },
  render: () => <Stored name="A" />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Add' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('6')
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('5')
  },
}

// ---------------------------------------------------------------- useSafeTimeout

const onTimeout = fn()

function Timer() {
  const { setSafeTimeout, clearSafeTimeout } = useSafeTimeout()
  const [id, setId] = useState<number>()
  return (
    <>
      <Button onClick={() => setId(setSafeTimeout(onTimeout, 500))}>Start</Button>
      <Button onClick={() => clearSafeTimeout(id)}>Cancel</Button>
    </>
  )
}

function Removable() {
  const [shown, setShown] = useState(true)
  return (
    <>
      {shown && <Timer />}
      <Button onClick={() => setShown(false)}>Leave</Button>
    </>
  )
}

export const TimeoutRunsOnce: Story = {
  beforeEach: () => void onTimeout.mockClear(),
  render: () => <Removable />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Start' }))
    await waitFor(() => expect(onTimeout).toHaveBeenCalledTimes(1), { timeout: 3000 })
  },
}

export const TimeoutCanBeCanceled: Story = {
  beforeEach: () => void onTimeout.mockClear(),
  render: () => <Removable />,
  play: async ({ canvas, userEvent }) => {
    // Cancelar sem nada esperando não faz nada.
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Start' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await wait(700)
    await expect(onTimeout).not.toHaveBeenCalled()
  },
}

export const TimeoutStopsWhenTheComponentLeaves: Story = {
  beforeEach: () => void onTimeout.mockClear(),
  render: () => <Removable />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Start' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Leave' }))
    await waitFor(() => expect(canvas.queryByRole('button', { name: 'Start' })).not.toBeInTheDocument())
    await wait(700)
    await expect(onTimeout).not.toHaveBeenCalled()
  },
}

// ---------------------------------------------------------------- useCopyToClipboard

function Copier() {
  const { copy, copied, error } = useCopyToClipboard({ resetAfter: 200 })
  return (
    <>
      <Button onClick={() => void copy('R$120')}>Copy</Button>
      <output>{copied ? 'copied' : error ? 'failed' : 'idle'}</output>
    </>
  )
}

export const CopySaysItWorkedAndResets: Story = {
  render: () => <Copier />,
  play: async ({ canvas, userEvent }) => {
    const write = spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    await userEvent.click(canvas.getByRole('button', { name: 'Copy' }))
    await expect(write).toHaveBeenCalledWith('R$120')
    await canvas.findByText('copied')
    await canvas.findByText('idle')
    write.mockRestore()
  },
}

export const CopySaysItFailedAndResets: Story = {
  render: () => <Copier />,
  play: async ({ canvas, userEvent }) => {
    const write = spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('Denied'))
    await userEvent.click(canvas.getByRole('button', { name: 'Copy' }))
    await canvas.findByText('failed')
    await canvas.findByText('idle')
    write.mockRestore()
  },
}

// ---------------------------------------------------------------- useSelection

const ALL = ['a', 'b', 'c', 'd']

function Selection() {
  const [ids, setIds] = useState(ALL)
  const selection = useSelection(ids)
  return (
    <>
      <output>
        {selection.selectedIds.join(',') || 'none'} {selection.allSelected ? 'all' : selection.someSelected ? 'some' : 'empty'}
      </output>
      {ids.map((id) => (
        <Button key={id} aria-pressed={selection.isSelected(id)} onClick={(event) => selection.toggle(id, event.shiftKey)}>
          {id}
        </Button>
      ))}
      <Button onClick={selection.toggleAll}>Toggle all</Button>
      <Button onClick={selection.selectAll}>Select all</Button>
      <Button onClick={selection.clear}>Clear</Button>
      <Button onClick={() => setIds(ids.filter((id) => id !== 'b'))}>Remove b</Button>
    </>
  )
}

export const SelectionTogglesOneByOne: Story = {
  render: () => <Selection />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('none empty')
    await userEvent.click(canvas.getByRole('button', { name: 'c' }))
    await userEvent.click(canvas.getByRole('button', { name: 'a' }))
    // Na ordem da lista, não na dos cliques.
    await expect(canvas.getByRole('status')).toHaveTextContent('a,c some')
    await expect(canvas.getByRole('button', { name: 'a' })).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(canvas.getByRole('button', { name: 'c' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('a some')
  },
}

export const SelectionTakesARangeWithShift: Story = {
  render: () => <Selection />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'd' }))
    await userEvent.keyboard('{Shift>}')
    await userEvent.click(canvas.getByRole('button', { name: 'b' }))
    await userEvent.keyboard('{/Shift}')
    await expect(canvas.getByRole('status')).toHaveTextContent('b,c,d some')
    // O mesmo gesto a partir de um item marcado desmarca o trecho.
    await userEvent.keyboard('{Shift>}')
    await userEvent.click(canvas.getByRole('button', { name: 'c' }))
    await userEvent.keyboard('{/Shift}')
    await expect(canvas.getByRole('status')).toHaveTextContent('d some')
  },
}

export const SelectionOfAllAndNone: Story = {
  render: () => <Selection />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Toggle all' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('a,b,c,d all')
    await userEvent.click(canvas.getByRole('button', { name: 'Toggle all' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('none empty')
    await userEvent.click(canvas.getByRole('button', { name: 'Select all' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('a,b,c,d all')
    await userEvent.click(canvas.getByRole('button', { name: 'Clear' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('none empty')
  },
}

export const SelectionForgetsWhatLeavesTheList: Story = {
  render: () => <Selection />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'a' }))
    await userEvent.click(canvas.getByRole('button', { name: 'b' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Remove b' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('a some')
  },
}

// ---------------------------------------------------------------- useDisclosure

function Disclosure(options: DisclosureOptions) {
  const { open, show, hide, triggerProps, contentProps } = useDisclosure(options)
  return (
    <>
      <Button {...triggerProps}>Details</Button>
      <Button onClick={show}>Show</Button>
      <Button onClick={hide}>Hide</Button>
      <div {...contentProps}>The content</div>
      <output>{open ? 'open' : 'closed'}</output>
    </>
  )
}

export const DisclosureLinksTheButtonToTheContent: Story = {
  render: () => <Disclosure />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Details' })
    const content = canvas.getByText('The content')
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(trigger).toHaveAttribute('aria-controls', content.id)
    await expect(content).not.toBeVisible()
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(content).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Hide' }))
    await expect(content).not.toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    await expect(content).toBeVisible()
  },
}

export const DisclosureCanStartOpen: Story = {
  render: () => <Disclosure defaultOpen />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText('The content')).toBeVisible()
  },
}

const onOpenChange = fn()

export const DisclosureControlledOnlyAsks: Story = {
  beforeEach: () => void onOpenChange.mockClear(),
  render: () => <Disclosure open={false} onOpenChange={onOpenChange} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Details' }))
    await expect(onOpenChange).toHaveBeenCalledWith(true)
    await expect(canvas.getByRole('status')).toHaveTextContent('closed')
  },
}

export const DisclosureControlledShowsWhatYouSay: Story = {
  beforeEach: () => void onOpenChange.mockClear(),
  render: () => <Disclosure open onOpenChange={onOpenChange} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('The content')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Details' }))
    await expect(onOpenChange).toHaveBeenCalledWith(false)
    await expect(canvas.getByText('The content')).toBeVisible()
  },
}

// ---------------------------------------------------------------- usePagination

function Pages(options: PaginationOptions) {
  const p = usePagination(options)
  return (
    <>
      <output>
        page {p.page} of {p.pageCount}, items {p.start} to {p.end}
      </output>
      <Button onClick={p.first}>First</Button>
      <Button disabled={!p.hasPrevious} onClick={p.previous}>Previous</Button>
      <Button disabled={!p.hasNext} onClick={p.next}>Next</Button>
      <Button onClick={p.last}>Last</Button>
      <Button onClick={() => p.setPage(99)}>Go to 99</Button>
    </>
  )
}

export const PaginationWalksAndStopsAtTheEnds: Story = {
  render: () => <Pages totalItems={25} />,
  play: async ({ canvas, userEvent }) => {
    const status = canvas.getByRole('status')
    await expect(status).toHaveTextContent('page 1 of 3, items 0 to 10')
    await expect(canvas.getByRole('button', { name: 'Previous' })).toBeDisabled()
    await userEvent.click(canvas.getByRole('button', { name: 'Next' }))
    await expect(status).toHaveTextContent('page 2 of 3, items 10 to 20')
    await userEvent.click(canvas.getByRole('button', { name: 'Previous' }))
    await expect(status).toHaveTextContent('page 1 of 3')
    await userEvent.click(canvas.getByRole('button', { name: 'Last' }))
    // A última página não passa do fim da lista.
    await expect(status).toHaveTextContent('page 3 of 3, items 20 to 25')
    await expect(canvas.getByRole('button', { name: 'Next' })).toBeDisabled()
    await userEvent.click(canvas.getByRole('button', { name: 'First' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Go to 99' }))
    await expect(status).toHaveTextContent('page 3 of 3')
  },
}

const onPageChange = fn()

export const PaginationControlledOnlyAsks: Story = {
  beforeEach: () => void onPageChange.mockClear(),
  render: () => <Pages pageCount={5} page={2} onPageChange={onPageChange} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Next' }))
    await expect(onPageChange).toHaveBeenCalledTimes(1)
    await expect(onPageChange).toHaveBeenCalledWith(3)
    await expect(canvas.getByRole('status')).toHaveTextContent('page 2 of 5')
  },
}

export const PaginationOfAnEmptyListHasOnePage: Story = {
  render: () => <Pages totalItems={0} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('page 1 of 1')
  },
}

export const PaginationNumbersWithGaps: Story = {
  play: async () => {
    await expect(buildPageItems(1, 3, 1, 2)).toEqual([1, 2, 3])
    await expect(buildPageItems(6, 12, 1, 2)).toEqual([1, 'gap-start', 4, 5, 6, 7, 8, 'gap-end', 12])
    // Um salto de uma página só mostra a página.
    await expect(buildPageItems(5, 9, 1, 2)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9])
    // Sem vizinhas, os dois saltos continuam sendo itens diferentes.
    await expect(buildPageItems(5, 10, 1, 0)).toEqual([1, 'gap-start', 5, 'gap-end', 10])
  },
  render: () => <p>No interface: only the numbers.</p>,
}

// ---------------------------------------------------------------- useOnlineStatus

function Online() {
  return <output>{useOnlineStatus() ? 'online' : 'offline'}</output>
}

export const OnlineStatusFollowsTheNetwork: Story = {
  beforeEach: () => () => void Reflect.deleteProperty(navigator, 'onLine'),
  render: () => <Online />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('online')
    Object.defineProperty(navigator, 'onLine', { configurable: true, value: false })
    window.dispatchEvent(new Event('offline'))
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('offline'))
    Object.defineProperty(navigator, 'onLine', { configurable: true, value: true })
    window.dispatchEvent(new Event('online'))
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('online'))
  },
}
