import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Avatar } from './Avatar.tsx'

const meta = { title: 'Tests/Avatar', component: Avatar } satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const APhotoThatFailsBecomesInitials: Story = {
  args: { src: 'data:image/png;base64,broken', alt: 'Ana Maria Souza' },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('AS')).toBeVisible()
    await expect(canvas.getByRole('img', { name: 'Ana Maria Souza' })).toBeVisible()
  },
}

export const OneNameGivesOneLetter: Story = {
  args: { name: 'ana' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('A')).toBeVisible()
    // Sem `alt`, é decorativo.
    await expect(canvas.queryByRole('img')).not.toBeInTheDocument()
  },
}

// Uma cor lida do tema, como o navegador a calcula: para comparar com o que o avatar pinta.
const resolved = (token: string) => {
  const probe = document.createElement('span')
  probe.style.color = `var(--color-${token})`
  document.body.append(probe)
  const value = getComputedStyle(probe).color
  probe.remove()
  return value
}

export const ColorAndTextColorPaintTheInitials: Story = {
  render: () => (
    <p>
      <Avatar alt="Plain Person" />
      <Avatar alt="Paired Person" color="accent" />
      <Avatar alt="Unpaired Person" color="violet" />
      <Avatar alt="Chosen Person" color="success-subtle" textColor="text" />
      <Avatar alt="Text Only" textColor="info" />
      <Avatar alt="Square Team" square color="info-subtle" />
      <Avatar alt="Styled Person" color="violet-subtle" style={{ marginInlineStart: '1rem' }} />
    </p>
  ),
  play: async ({ canvas }) => {
    const avatar = (name: string) => canvas.getByRole('img', { name })
    const style = (name: string) => getComputedStyle(avatar(name))
    // Sem cor, fica como sempre foi.
    await expect(style('Plain Person').backgroundColor).toBe(resolved('accent-subtle'))
    await expect(style('Plain Person').color).toBe(resolved('accent'))
    // Com cor: o fundo na cor; as iniciais no par `on-…` quando existe, senão no fundo da página.
    await expect(style('Paired Person').backgroundColor).toBe(resolved('accent'))
    await expect(style('Paired Person').color).toBe(resolved('on-accent'))
    await expect(style('Unpaired Person').backgroundColor).toBe(resolved('violet'))
    await expect(style('Unpaired Person').color).toBe(resolved('bg'))
    // Os pares `on-…` hoje têm o mesmo valor do `bg`: confere o token escolhido, não só a cor que aparece.
    await expect(avatar('Paired Person').style.getPropertyValue('--avatar-text')).toBe('var(--color-on-accent)')
    await expect(avatar('Unpaired Person').style.getPropertyValue('--avatar-text')).toBe('var(--color-bg)')
    // `textColor` vence o par; sozinho, muda só as iniciais.
    await expect(style('Chosen Person').backgroundColor).toBe(resolved('success-subtle'))
    await expect(style('Chosen Person').color).toBe(resolved('text'))
    await expect(style('Text Only').backgroundColor).toBe(resolved('accent-subtle'))
    await expect(style('Text Only').color).toBe(resolved('info'))
    // O quadrado também aceita a cor. Num fundo `-subtle`, as iniciais vão na cor base dele.
    await expect(style('Square Team').backgroundColor).toBe(resolved('info-subtle'))
    await expect(style('Square Team').color).toBe(resolved('info'))
    await expect(style('Styled Person').color).toBe(resolved('violet'))
    // O `style` de quem usa continua valendo junto com a cor.
    await expect(avatar('Styled Person').style.marginInlineStart).toBe('1rem')
    await expect(style('Styled Person').backgroundColor).toBe(resolved('violet-subtle'))
  },
}
