import type { Meta, StoryObj } from '@storybook/react-vite'
import { Pencil } from 'lucide-react'
import type { FormEvent } from 'react'
import { expect, fn } from 'storybook/test'
import { IconButton } from '../IconButton/IconButton.tsx'
import { TextInput } from '../TextInput/TextInput.tsx'
import { colorTokens } from '../../../theme/colorTokens.ts'
import { Button } from './Button.tsx'

const onClick = fn()
const onSubmit = fn((event: FormEvent) => event.preventDefault())

const meta = {
  title: 'Tests/Button',
  beforeEach: () => {
    onClick.mockClear()
    onSubmit.mockClear()
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const ClicksRun: Story = {
  render: () => (
    <>
      <Button onClick={onClick}>Save</Button>
      <IconButton icon={Pencil} aria-label="Edit" onClick={onClick} />
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Edit' }))
    await expect(onClick).toHaveBeenCalledTimes(2)
  },
}

const ignoresEverything: Story['play'] = async ({ canvas, userEvent }) => {
  const button = canvas.getByRole('button')
  await expect(button).toHaveAttribute('aria-busy', 'true')
  button.focus()
  await expect(button).toHaveFocus()
  await userEvent.keyboard('{Enter}')
  button.click()
  await expect(onClick).not.toHaveBeenCalled()
  await expect(onSubmit).not.toHaveBeenCalled()
}

export const LoadingIgnoresClicksAndDoesNotSubmit: Story = {
  render: () => (
    <form aria-label="Entry" onSubmit={onSubmit}>
      <Button type="submit" loading onClick={onClick}>Save</Button>
    </form>
  ),
  play: ignoresEverything,
}

export const LoadingIconIgnoresClicksAndDoesNotSubmit: Story = {
  render: () => (
    <form aria-label="Entry" onSubmit={onSubmit}>
      <IconButton type="submit" loading icon={Pencil} aria-label="Edit" onClick={onClick} />
    </form>
  ),
  play: ignoresEverything,
}

// Uma cor lida do tema, como o navegador a calcula: para comparar com o que o botão pinta.
const resolved = (token: string) => {
  const probe = document.createElement('span')
  probe.style.color = `var(--color-${token})`
  document.body.append(probe)
  const value = getComputedStyle(probe).color
  probe.remove()
  return value
}

const button = (canvas: { getByRole: (role: 'button', options: { name: string }) => HTMLElement }, name: string) =>
  getComputedStyle(canvas.getByRole('button', { name }))

export const ColorPaintsEachVariant: Story = {
  render: () => (
    <>
      <Button variant="primary" color="success">Filled</Button>
      <Button variant="primary" color="accent">Filled accent</Button>
      <Button variant="secondary" color="violet">Bordered</Button>
      <Button variant="ghost" color="violet">Plain</Button>
      <Button variant="danger" color="success">Destroy</Button>
      <IconButton variant="primary" color="info" icon={Pencil} aria-label="Edit" />
    </>
  ),
  play: async ({ canvas }) => {
    // Cheio: o fundo na cor; o texto no par `on-…` quando existe, senão no fundo da página.
    await expect(button(canvas, 'Filled').backgroundColor).toBe(resolved('success'))
    await expect(button(canvas, 'Filled').color).toBe(resolved('bg'))
    await expect(button(canvas, 'Filled accent').color).toBe(resolved('on-accent'))
    await expect(button(canvas, 'Edit').backgroundColor).toBe(resolved('info'))
    // Borda: a borda e o texto na cor.
    await expect(button(canvas, 'Bordered').borderTopColor).toBe(resolved('violet'))
    await expect(button(canvas, 'Bordered').color).toBe(resolved('violet'))
    // Sem fundo: só o texto na cor.
    await expect(button(canvas, 'Plain').color).toBe(resolved('violet'))
    // O danger ignora a cor: continua vermelho, e a cor nem chega ao botão.
    await expect(button(canvas, 'Destroy').backgroundColor).toBe(resolved('danger'))
    await expect(canvas.getByRole('button', { name: 'Destroy' }).style.getPropertyValue('--button-color')).toBe('')
    // Os pares `on-…` hoje têm o mesmo valor do `bg`: confere o token escolhido, não só a cor que aparece.
    await expect(canvas.getByRole('button', { name: 'Filled accent' }).style.getPropertyValue('--button-on-color')).toBe('var(--color-on-accent)')
    await expect(canvas.getByRole('button', { name: 'Filled' }).style.getPropertyValue('--button-on-color')).toBe('var(--color-bg)')
  },
}

export const IconColorPaintsOnlyTheIcon: Story = {
  render: () => (
    <>
      <Button variant="secondary" leadingVisual={Pencil} iconColor="success">Rename</Button>
      <IconButton variant="primary" color="accent-subtle" iconColor="text" icon={Pencil} aria-label="Edit" />
    </>
  ),
  play: async ({ canvas }) => {
    const rename = canvas.getByRole('button', { name: 'Rename' })
    await expect(getComputedStyle(rename.querySelector('svg')!).color).toBe(resolved('success'))
    await expect(getComputedStyle(rename).color).toBe(resolved('text'))
    const edit = canvas.getByRole('button', { name: 'Edit' })
    await expect(getComputedStyle(edit).backgroundColor).toBe(resolved('accent-subtle'))
    await expect(getComputedStyle(edit.querySelector('svg')!).color).toBe(resolved('text'))
  },
}

export const DisabledIgnoresColors: Story = {
  render: () => (
    <>
      <Button variant="primary" color="success" iconColor="warning" leadingVisual={Pencil} disabled>Colored</Button>
      <Button variant="primary" leadingVisual={Pencil} disabled>Reference</Button>
    </>
  ),
  play: async ({ canvas }) => {
    const colored = canvas.getByRole('button', { name: 'Colored' })
    const reference = canvas.getByRole('button', { name: 'Reference' })
    await expect(getComputedStyle(colored).backgroundColor).toBe(getComputedStyle(reference).backgroundColor)
    await expect(getComputedStyle(colored.querySelector('svg')!).color).toBe(getComputedStyle(reference.querySelector('svg')!).color)
  },
}

export const StyleStillApplies: Story = {
  render: () => (
    <Button variant="primary" color="success" style={{ marginInlineStart: '1rem' }}>Styled</Button>
  ),
  play: async ({ canvas }) => {
    const styled = canvas.getByRole('button', { name: 'Styled' })
    await expect(styled.style.marginInlineStart).toBe('1rem')
    await expect(getComputedStyle(styled).backgroundColor).toBe(resolved('success'))
  },
}

// A lista de nomes do `color` tem de bater com o tokens.css: nenhum nome que não exista, nenhum token esquecido.
export const ColorListMatchesTokens: Story = {
  render: () => <span />,
  play: async () => {
    const declared = new Set<string>()
    for (const sheet of document.styleSheets) {
      let rules: CSSRuleList
      try {
        rules = sheet.cssRules
      } catch {
        continue
      }
      for (const rule of rules) {
        if (!(rule instanceof CSSStyleRule)) continue
        for (const property of rule.style) if (property.startsWith('--color-')) declared.add(property.slice('--color-'.length))
      }
    }
    await expect([...declared].sort()).toEqual([...colorTokens].sort())
  },
}

// ---------- Tamanhos no celular ----------
// Abaixo de 48rem o DS pede alvos de toque de 44px. Os botões mantêm a altura desenhada de cada tamanho e ganham a
// área de toque com uma área invisível; os campos continuam crescendo.

const phone = { viewport: { value: 'sm', isRotated: false } }
const SIZES = { sm: 24, md: 32, lg: 40, xl: 48 } as const
const TOUCH = 44

/** Quem recebe um toque nesse ponto da tela. */
const hit = (x: number, y: number) => document.elementFromPoint(x, y)

const Room = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '4rem', padding: '3rem' }}>{children}</div>
)

const sizes = (
  <Room>
    {(Object.keys(SIZES) as (keyof typeof SIZES)[]).map((size) => (
      <Button key={size} size={size}>{`Size ${size}`}</Button>
    ))}
  </Room>
)

export const SizesStayDifferentOnAPhone: Story = {
  globals: phone,
  render: () => sizes,
  play: async ({ canvas }) => {
    for (const [size, height] of Object.entries(SIZES)) {
      await expect(canvas.getByRole('button', { name: `Size ${size}` }).getBoundingClientRect().height).toBeCloseTo(height, 0)
    }
  },
}

export const TouchAreaReachesTheTargetOnAPhone: Story = {
  globals: phone,
  render: () => sizes,
  play: async ({ canvas }) => {
    for (const [size, height] of Object.entries(SIZES)) {
      const button = canvas.getByRole('button', { name: `Size ${size}` })
      const box = button.getBoundingClientRect()
      const x = box.left + box.width / 2
      const reach = Math.max(0, (TOUCH - height) / 2)
      // Dentro da área estendida: acerta o botão. Logo além dela: não.
      await expect(button.contains(hit(x, box.top - reach + 1))).toBe(true)
      await expect(button.contains(hit(x, box.bottom + reach - 1))).toBe(true)
      await expect(button.contains(hit(x, box.top - reach - 2))).toBe(false)
      await expect(button.contains(hit(x, box.bottom + reach + 2))).toBe(false)
    }
  },
}

export const IconButtonTouchAreaGrowsSideways: Story = {
  globals: phone,
  render: () => (
    <Room>
      <IconButton icon={Pencil} aria-label="Edit" size="sm" />
    </Room>
  ),
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Edit' })
    const box = button.getBoundingClientRect()
    const y = box.top + box.height / 2
    await expect(box.width).toBeCloseTo(24, 0)
    await expect(button.contains(hit(box.left - 9, y))).toBe(true)
    await expect(button.contains(hit(box.right + 9, y))).toBe(true)
    await expect(button.contains(hit(box.left - 12, y))).toBe(false)
  },
}

/** Where the pointer is precise, the button is as big as it is drawn. */
export const NoExtraTouchAreaOnADesktop: Story = {
  render: () => sizes,
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Size sm' })
    const box = button.getBoundingClientRect()
    await expect(box.height).toBeCloseTo(24, 0)
    await expect(button.contains(hit(box.left + box.width / 2, box.top - 3))).toBe(false)
  },
}

/** The fields still grow to the touch target on a phone: only the buttons are drawn smaller. */
export const FieldsStillGrowOnAPhone: Story = {
  globals: phone,
  render: () => (
    <Room>
      <TextInput aria-label="Amount" />
    </Room>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Amount' }).getBoundingClientRect().height).toBeGreaterThanOrEqual(TOUCH)
  },
}
