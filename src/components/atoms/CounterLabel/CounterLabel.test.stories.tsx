import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { CounterLabel } from './CounterLabel.tsx'

const meta = { title: 'Tests/CounterLabel' } satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

// Uma cor lida do tema, como o navegador a calcula: para comparar com o que o contador pinta.
const resolved = (token: string) => {
  const probe = document.createElement('span')
  probe.style.color = `var(--color-${token})`
  document.body.append(probe)
  const value = getComputedStyle(probe).color
  probe.remove()
  return value
}

export const ColorAndTextColorPaintTheCount: Story = {
  render: () => (
    <p>
      <CounterLabel data-testid="secondary">1</CounterLabel>
      <CounterLabel data-testid="primary" variant="primary">2</CounterLabel>
      <CounterLabel data-testid="paired" color="danger">3</CounterLabel>
      <CounterLabel data-testid="unpaired" variant="primary" color="violet">4</CounterLabel>
      <CounterLabel data-testid="chosen" color="success-subtle" textColor="text">5</CounterLabel>
      <CounterLabel data-testid="text-only" textColor="accent">6</CounterLabel>
      <CounterLabel data-testid="styled" color="info" style={{ marginInlineStart: '1rem' }}>7</CounterLabel>
    </p>
  ),
  play: async ({ canvas }) => {
    const style = (id: string) => getComputedStyle(canvas.getByTestId(id))
    // Sem cor, cada variante fica como sempre foi.
    await expect(style('secondary').backgroundColor).toBe(resolved('bg-hover'))
    await expect(style('secondary').color).toBe(resolved('text-secondary'))
    await expect(style('primary').backgroundColor).toBe(resolved('primary'))
    await expect(style('primary').color).toBe(resolved('on-primary'))
    // Com cor, em qualquer variante: o fundo na cor; o número no par `on-…` quando existe, senão no fundo da página.
    await expect(style('paired').backgroundColor).toBe(resolved('danger'))
    await expect(style('paired').color).toBe(resolved('on-danger'))
    await expect(style('unpaired').backgroundColor).toBe(resolved('violet'))
    await expect(style('unpaired').color).toBe(resolved('bg'))
    // Os pares `on-…` hoje têm o mesmo valor do `bg`: confere o token escolhido, não só a cor que aparece.
    await expect(canvas.getByTestId('paired').style.getPropertyValue('--counter-text')).toBe('var(--color-on-danger)')
    await expect(canvas.getByTestId('unpaired').style.getPropertyValue('--counter-text')).toBe('var(--color-bg)')
    // `textColor` vence o par; sozinho, muda só o número da variante.
    await expect(style('chosen').backgroundColor).toBe(resolved('success-subtle'))
    await expect(style('chosen').color).toBe(resolved('text'))
    await expect(style('text-only').backgroundColor).toBe(resolved('bg-hover'))
    await expect(style('text-only').color).toBe(resolved('accent'))
    // O `style` de quem usa continua valendo junto com a cor.
    await expect(canvas.getByTestId('styled').style.marginInlineStart).toBe('1rem')
    await expect(style('styled').backgroundColor).toBe(resolved('info'))
  },
}
