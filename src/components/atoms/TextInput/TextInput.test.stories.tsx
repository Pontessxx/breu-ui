import type { Meta, StoryObj } from '@storybook/react-vite'
import { Lock } from 'lucide-react'
import { expect } from 'storybook/test'
import { SearchField } from '../../molecules/SearchField/SearchField.tsx'
import { TextInput } from './TextInput.tsx'

const meta = { title: 'Tests/TextInput', component: TextInput } satisfies Meta<typeof TextInput>

export default meta
type Story = StoryObj<typeof meta>

// Distância entre a borda de fora do campo e o início do ícone.
function inset(icon: Element, box: Element) {
  return icon.getBoundingClientRect().left - box.getBoundingClientRect().left
}

export const TheLeadingIconSitsLikeTheSearchIcon: Story = {
  render: () => (
    <div>
      <TextInput aria-label="Password" leadingVisual={Lock} />
      <SearchField label="Search" value="" onChange={() => {}} />
    </div>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText('Password')
    const box = input.closest('.text-input-box')!
    const textInputIcon = box.querySelector('svg')!
    const search = canvas.getByRole('searchbox')
    const searchIcon = search.parentElement!.querySelector('svg')!
    await expect(inset(textInputIcon, box)).toBeCloseTo(inset(searchIcon, search), 1)
  },
}
