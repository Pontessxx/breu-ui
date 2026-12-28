import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, waitFor } from 'storybook/test'
import { Pagination } from './Pagination.tsx'

const meta = {
  title: 'Tests/Pagination',
  component: Pagination,
  args: { currentPage: 5, pageCount: 10, onPageChange: fn() },
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

export const SaysWhichPageWasChosen: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Page 7' }))
    await expect(args.onPageChange).toHaveBeenLastCalledWith(expect.anything(), 7)
    await userEvent.click(canvas.getByRole('button', { name: 'Previous page' }))
    await expect(args.onPageChange).toHaveBeenLastCalledWith(expect.anything(), 4)
    await userEvent.click(canvas.getByRole('button', { name: 'Next page' }))
    await expect(args.onPageChange).toHaveBeenLastCalledWith(expect.anything(), 6)
    await expect(canvas.getByRole('button', { name: 'Page 5' })).toHaveAttribute('aria-current', 'page')
  },
}

export const WithUrlsThePagesAreLinks: Story = {
  args: { currentPage: 1, hrefBuilder: (page) => `#page-${page}` },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Page 2' })).toHaveAttribute('href', '#page-2')
    await expect(canvas.getByRole('button', { name: 'Previous page' })).toBeDisabled()
  },
}

export const WithoutNeighborsItHasTwoGaps: Story = {
  args: { surroundingPageCount: 0 },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByText('…')).toHaveLength(2)
  },
}

// O `userEvent.hover` não ativa o `:hover` do CSS, então o teste lê a regra: ao passar o mouse na página atual,
// o destaque (o `::before` do `nav`, ou o próprio botão sem medida) usa o `primary-hover`.
function hoverRules() {
  const found: CSSStyleRule[] = []
  const visit = (rules: CSSRuleList) => {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule && rule.selectorText.includes("[aria-current=\"page\"]:hover")) found.push(rule)
      else if ('cssRules' in rule) visit((rule as CSSGroupingRule).cssRules)
    }
  }
  for (const sheet of document.styleSheets) {
    try {
      visit(sheet.cssRules)
    } catch {
      // folha de outra origem: não é nossa
    }
  }
  return found
}

export const TheCurrentPageTurnsTealOnHover: Story = {
  play: async () => {
    const rules = hoverRules()
    await expect(rules.some((rule) => rule.selectorText.includes('::before'))).toBe(true)
    await expect(rules.some((rule) => rule.selectorText.includes('.pagination:not(.pagination--thumb)'))).toBe(true)
    for (const rule of rules) await expect(rule.style.getPropertyValue('background')).toBe('var(--color-primary-hover)')
  },
}

/** A cor do destaque troca suave (entra e sai), sem cortar o deslize até a página. */
export const TheHighlightFadesBetweenColors: Story = {
  play: async ({ canvasElement }) => {
    const nav = canvasElement.querySelector('.pagination')!
    await waitFor(() => expect(nav).toHaveClass('pagination--ready'))
    const style = getComputedStyle(nav, '::before')
    const properties = style.transitionProperty.split(', ')
    // O navegador devolve o nome como foi escrito: `background`.
    const index = properties.findIndex((name) => name === 'background' || name === 'background-color')
    await expect(index).toBeGreaterThanOrEqual(0)
    await expect(properties).toContain('transform')
    const duration = style.transitionDuration.split(', ')[index]
    await expect(parseFloat(duration)).toBeGreaterThan(0)
  },
}

/** Na Archivo os dígitos ficam abaixo do meio da linha: o número sobe um pouco (medido em pixels a 1x e a 2x). */
export const TheNumbersAreRaisedToTheCenterOfTheCircle: Story = {
  play: async ({ canvas }) => {
    const number = canvas.getByRole('button', { name: 'Page 5' }).querySelector('.pagination__number')!
    await expect(number).toHaveTextContent('5')
    await expect(parseFloat(getComputedStyle(number).top)).toBeLessThan(0)
  },
}

/** Tudo é redondo: setas, números de um dígito e números de dois (o "10"): largura igual à altura. */
export const EveryButtonIsRound: Story = {
  play: async ({ canvasElement }) => {
    const buttons = canvasElement.querySelectorAll('.pagination__button')
    await expect(buttons.length).toBeGreaterThan(5)
    for (const button of buttons) {
      const box = button.getBoundingClientRect()
      await expect(box.width).toBeCloseTo(box.height, 0)
    }
  },
}

/** Setas, números e reticências no mesmo eixo: nenhum fica mais alto que o outro. */
export const EverythingSharesTheSameVerticalCenter: Story = {
  play: async ({ canvasElement }) => {
    const parts = canvasElement.querySelectorAll('.pagination__button, .pagination__gap')
    const centers = [...parts].map((part) => {
      const box = part.getBoundingClientRect()
      return box.top + box.height / 2
    })
    await expect(parts.length).toBeGreaterThan(5)
    await expect(Math.max(...centers) - Math.min(...centers)).toBeLessThan(0.5)
  },
}
