import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../../atoms/Button/Button.tsx'
import { DoDont } from './DoDont.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/DoDont',
  component: DoDont,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'do', 'dont', 'doSample', 'dontSample'),
    inCategory('Appearance', 'wide'),
    noControl('doSample', 'dontSample'),
  ),
  args: {
    do: 'Name what the button does.',
    dont: 'Do not use a vague label.',
  },
} satisfies Meta<typeof DoDont>

export default meta
type Story = StoryObj<typeof meta>

export const TextOnly: Story = {}
export const WithSamples: Story = {
  args: {
    doSample: <Button variant="primary">Save budget</Button>,
    dontSample: <Button variant="primary">OK</Button>,
  },
}
