import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { computePosition, type OverlayAlign, type OverlaySide } from './useAnchoredPosition.ts'

const meta = { title: 'Tests/Hooks/Position', render: () => <p>No interface: only the numbers.</p> } satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const WINDOW = { width: 1000, height: 800 }
const SIZE = { width: 200, height: 100 }

/** Âncora de 100 × 40, flutuante de 200 × 100, janela de 1000 × 800 e distância de 10 (rem de 10, para as contas). */
const at = (side: OverlaySide, align: OverlayAlign = 'start', x = 400, y = 300, inward = 0) => {
  const options = { side, align, anchorOffset: 1, alignmentOffset: inward }
  const { side: used, left, top } = computePosition(new DOMRect(x, y, 100, 40), SIZE, WINDOW, options, 10)
  return [used, left, top]
}

export const EachSide: Story = {
  play: async () => {
    await expect(at('outside-bottom')).toEqual(['outside-bottom', 400, 350])
    await expect(at('outside-top')).toEqual(['outside-top', 400, 190])
    await expect(at('outside-right')).toEqual(['outside-right', 510, 300])
    await expect(at('outside-left')).toEqual(['outside-left', 190, 300])
    await expect(at('inside-top')).toEqual(['inside-top', 400, 310])
    await expect(at('inside-bottom')).toEqual(['inside-bottom', 400, 230])
    await expect(at('inside-left')).toEqual(['inside-left', 410, 300])
    await expect(at('inside-right')).toEqual(['inside-right', 290, 300])
    await expect(at('inside-center')).toEqual(['inside-center', 350, 270])
  },
}

export const EachAlignment: Story = {
  play: async () => {
    await expect(at('outside-bottom', 'center')).toEqual(['outside-bottom', 350, 350])
    await expect(at('outside-bottom', 'end')).toEqual(['outside-bottom', 300, 350])
    await expect(at('outside-right', 'center')).toEqual(['outside-right', 510, 270])
    await expect(at('outside-right', 'end')).toEqual(['outside-right', 510, 240])
    // O deslocamento é sempre para dentro da borda de alinhamento.
    await expect(at('outside-bottom', 'start', 400, 300, 2)).toEqual(['outside-bottom', 420, 350])
    await expect(at('outside-bottom', 'end', 400, 300, 2)).toEqual(['outside-bottom', 280, 350])
  },
}

export const FlipsWhenThereIsNoRoom: Story = {
  play: async () => {
    await expect(at('outside-bottom', 'start', 400, 750)).toEqual(['outside-top', 400, 640])
    await expect(at('outside-top', 'start', 400, 20)).toEqual(['outside-bottom', 400, 70])
    await expect(at('outside-right', 'start', 850, 300)).toEqual(['outside-left', 640, 300])
    await expect(at('outside-left', 'start', 50, 300)).toEqual(['outside-right', 160, 300])
  },
}

export const StaysInsideTheWindowWhileTheAnchorShows: Story = {
  play: async () => {
    await expect(at('outside-bottom', 'start', 880, 300)).toEqual(['outside-bottom', 795, 350])
    await expect(at('outside-bottom', 'end', 10, 300)).toEqual(['outside-bottom', 5, 350])
    // A âncora rolou para fora: o elemento vai junto.
    await expect(at('outside-bottom', 'start', 400, -200)).toEqual(['outside-bottom', 400, -150])
  },
}
