import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, waitFor, within } from 'storybook/test'
import { Breadcrumbs } from './Breadcrumbs.tsx'
import { fitContentBox, fixedBox, flexRowBox, overflowOf, wait } from '../../../stories/overflow.ts'

const meta = { title: 'Tests/Breadcrumbs' } satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const trail = (
  <Breadcrumbs overflow="menu">
    {['Home', 'Accounts', 'Checking', 'Statements', 'December', 'Details'].map((name, index, all) => (
      <Breadcrumbs.Item key={name} to={`/${index}`} selected={index === all.length - 1}>
        {name}
      </Breadcrumbs.Item>
    ))}
  </Breadcrumbs>
)

// Com `menu`, o que não cabe vai para o "…": nada passa da borda e a conta não muda sozinha depois.
const fitsIn = (style: object, change?: (box: HTMLElement) => void): Story => ({
  render: () => (
    <div data-box style={style}>
      {trail}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector<HTMLElement>('[data-box]')!
    await wait(200)
    change?.(box)
    await wait(400)
    const first = overflowOf(box, '.breadcrumbs__item')
    await wait(400)
    const second = overflowOf(box, '.breadcrumbs__item')
    await expect(first.past).toEqual([])
    await expect(second.shown).toBe(first.shown)
    // O primeiro, o "…" e o último.
    await expect(first.shown).toBeGreaterThanOrEqual(3)
    await expect(within(box).getByRole('button', { name: 'Show more breadcrumbs' })).toBeVisible()
  },
})

/** In a flex row, like a header with a title and actions, the trail shrinks and collapses instead of pushing out. */
export const MenuInFlexRowCollapses = fitsIn(flexRowBox)
export const MenuInFitContentCollapses = fitsIn(fitContentBox)
/** Items that get wider without the box changing, as when the font loads, are measured again. */
export const MenuMeasuresAgainWhenItemsWiden: Story = {
  render: () => (
    <div data-box style={{ width: '40rem' }}>
      {trail}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector<HTMLElement>('[data-box]')!
    await wait(200)
    // Em 40rem, tudo cabe.
    await expect(within(box).queryByRole('button', { name: 'Show more breadcrumbs' })).toBeNull()
    box.querySelectorAll<HTMLElement>('.breadcrumbs__item a, .breadcrumbs__item span').forEach((item) => (item.style.paddingInline = '3rem'))
    await wait(400)
    await expect(overflowOf(box, '.breadcrumbs__item').past).toEqual([])
    await expect(within(box).getByRole('button', { name: 'Show more breadcrumbs' })).toBeVisible()
  },
}

export const MenuStaysOpenWhenTheWidthChanges: Story = {
  render: () => (
    <div data-box style={fixedBox}>
      {trail}
    </div>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const box = canvasElement.querySelector<HTMLElement>('[data-box]')!
    await wait(200)
    const more = within(box).getByRole('button', { name: 'Show more breadcrumbs' })
    await userEvent.click(more)
    await waitFor(() => expect(screen.getByRole('menu', { name: 'More breadcrumbs' })).toBeVisible())
    box.style.width = '15rem'
    await wait(400)
    await expect(screen.getByRole('menu', { name: 'More breadcrumbs' })).toBeVisible()
    // Ao fechar, o foco volta ao "…" e a medida que esperou é feita.
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument())
    await expect(within(box).getByRole('button', { name: 'Show more breadcrumbs' })).toHaveFocus()
    await wait(300)
    await expect(overflowOf(box, '.breadcrumbs__item').past).toEqual([])
  },
}
