import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fireEvent } from 'storybook/test'
import { SampleChart } from './SampleChart.tsx'

const meta = { title: 'Tests/SampleChart', component: SampleChart } satisfies Meta<typeof SampleChart>

export default meta
type Story = StoryObj<typeof meta>

export const ThePointerShowsTheMonth: Story = {
  play: async ({ canvas, canvasElement }) => {
    const area = canvasElement.querySelector('.sample-chart__hit')!
    const box = area.getBoundingClientRect()
    await fireEvent.pointerMove(area, { clientX: box.left })
    await expect(canvas.getByRole('status')).toHaveTextContent('Jan 2026BalanceR$12,980')
    await expect(canvas.queryByText('vs. previous month')).not.toBeInTheDocument()
    // Março caiu em relação a fevereiro.
    await fireEvent.pointerMove(area, { clientX: box.left + (box.width * 2) / 11 })
    await expect(canvas.getByRole('status')).toHaveTextContent('Mar 2026')
    await expect(canvas.getByRole('status')).toHaveTextContent('− R$320')
    await fireEvent.pointerMove(area, { clientX: box.right })
    await expect(canvas.getByRole('status')).toHaveTextContent('+ R$900')
    await fireEvent.pointerOut(area)
    await expect(canvas.queryByRole('status')).not.toBeInTheDocument()
  },
}

export const ThePeriodChangesTheChart: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: '6M' }))
    await expect(canvas.getByRole('img', { name: 'Monthly balance in 2026, from R$15,300 to R$18,420' })).toBeVisible()
  },
}
