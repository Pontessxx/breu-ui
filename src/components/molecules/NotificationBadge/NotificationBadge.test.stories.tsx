import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect } from 'storybook/test'
import { Button } from '../../atoms/Button/Button.tsx'
import { NotificationBadge } from './NotificationBadge.tsx'

function Example({ start }: { start: number }) {
  const [count, setCount] = useState(start)
  return (
    <>
      <NotificationBadge count={count} label="unread notifications" animate>
        <Button>Inbox</Button>
      </NotificationBadge>
      <Button onClick={() => setCount(count + 1)}>Add</Button>
      <Button onClick={() => setCount(0)}>Read all</Button>
    </>
  )
}

const meta = { title: 'Tests/NotificationBadge', component: Example, args: { start: 98 } } satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const CountsAnnouncesAndDisappears: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const status = canvas.getByRole('status')
    const badge = () => canvasElement.querySelector('.notification-badge__badge')
    const pop = () => canvasElement.querySelector('.notification-badge__value--pop')
    await expect(status).toHaveTextContent('98 unread notifications')
    // O que já estava lá quando a tela abriu não se mexe.
    await expect(badge()).not.toHaveClass('notification-badge__badge--animate')
    await expect(pop()).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Add' }))
    await expect(status).toHaveTextContent('99 unread notifications')
    await expect(pop()).not.toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Add' }))
    await expect(status).toHaveTextContent('99+ unread notifications')
    await userEvent.click(canvas.getByRole('button', { name: 'Read all' }))
    await expect(status).toBeEmptyDOMElement()
    await expect(badge()).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Add' }))
    await expect(badge()).toHaveClass('notification-badge__badge--animate')
  },
}

export const ADotSaysTheSentence: Story = {
  render: () => (
    <NotificationBadge dot label="New activity">
      <Button>Inbox</Button>
    </NotificationBadge>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('New activity')
  },
}

// Uma cor lida do tema, como o navegador a calcula: para comparar com o que o badge pinta.
const resolved = (token: string) => {
  const probe = document.createElement('span')
  probe.style.color = `var(--color-${token})`
  document.body.append(probe)
  const value = getComputedStyle(probe).color
  probe.remove()
  return value
}

export const ColorAndTextColorPaintTheBadge: Story = {
  render: () => (
    <>
      <NotificationBadge count={1} label="plain"><Button>Plain</Button></NotificationBadge>
      <NotificationBadge count={2} color="danger" label="paired"><Button>Paired</Button></NotificationBadge>
      <NotificationBadge count={3} color="violet" label="unpaired"><Button>Unpaired</Button></NotificationBadge>
      <NotificationBadge count={4} color="accent-subtle" textColor="text" label="chosen"><Button>Chosen</Button></NotificationBadge>
      <NotificationBadge count={5} textColor="warning" label="text only"><Button>Text only</Button></NotificationBadge>
      <NotificationBadge dot color="success" label="Online"><Button>Dot</Button></NotificationBadge>
    </>
  ),
  play: async ({ canvas }) => {
    const counter = (name: string) => getComputedStyle(canvas.getByRole('button', { name }).parentElement!.querySelector('.counter-label')!)
    // Sem cor, fica como sempre foi.
    await expect(counter('Plain').backgroundColor).toBe(resolved('primary'))
    await expect(counter('Plain').color).toBe(resolved('on-primary'))
    // Com cor: o fundo na cor; o texto no par `on-…` quando existe, senão no fundo da página.
    await expect(counter('Paired').backgroundColor).toBe(resolved('danger'))
    await expect(counter('Paired').color).toBe(resolved('on-danger'))
    await expect(counter('Unpaired').backgroundColor).toBe(resolved('violet'))
    await expect(counter('Unpaired').color).toBe(resolved('bg'))
    // Os pares `on-…` hoje têm o mesmo valor do `bg`: confere o token escolhido, não só a cor que aparece.
    const label = (name: string) => canvas.getByRole('button', { name }).parentElement!.querySelector<HTMLElement>('.counter-label')!
    await expect(label('Paired').style.getPropertyValue('--counter-text')).toBe('var(--color-on-danger)')
    await expect(label('Unpaired').style.getPropertyValue('--counter-text')).toBe('var(--color-bg)')
    // `textColor` vence o par.
    await expect(counter('Chosen').backgroundColor).toBe(resolved('accent-subtle'))
    await expect(counter('Chosen').color).toBe(resolved('text'))
    // Só `textColor`: o fundo continua o `primary`.
    await expect(counter('Text only').backgroundColor).toBe(resolved('primary'))
    await expect(counter('Text only').color).toBe(resolved('warning'))
    // O ponto pega a cor.
    const dot = canvas.getByRole('button', { name: 'Dot' }).parentElement!.querySelector('.notification-badge__dot')!
    await expect(getComputedStyle(dot).backgroundColor).toBe(resolved('success'))
  },
}
