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
