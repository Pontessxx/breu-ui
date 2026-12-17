import type { Meta, StoryObj } from '@storybook/react-vite'
import { LayoutBox } from '../../../pages/Components/LayoutBox.tsx'
import { Stack } from './Stack.tsx'

const meta = { title: 'Atoms/Stack', component: Stack, tags: ['autodocs'] } satisfies Meta<typeof Stack>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Stack gap="xs" style={{ width: '18rem' }}>
      <Stack direction="horizontal" gap="xs">
        {['1', '2', '3'].map((n) => (
          <Stack.Item key={n} grow>
            <LayoutBox tall>{n}</LayoutBox>
          </Stack.Item>
        ))}
      </Stack>
      <LayoutBox>4</LayoutBox>
      <Stack direction="horizontal" gap="xs">
        <Stack.Item grow>
          <LayoutBox>5</LayoutBox>
        </Stack.Item>
        <Stack.Item grow>
          <LayoutBox>6</LayoutBox>
        </Stack.Item>
      </Stack>
    </Stack>
  ),
}
