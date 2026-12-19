import type { Meta, StoryObj } from '@storybook/react-vite'
import { Undo2 } from 'lucide-react'
import { Button } from '../../atoms/Button/Button.tsx'
import { Toast, type ToastVariant } from './Toast.tsx'
import { ToastProvider } from './ToastProvider.tsx'
import { useToast } from './useToast.ts'
import { argTypes, iconProps, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/Toast',
  component: Toast,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children', 'leadingVisual'),
    inCategory('Appearance', 'variant', 'showProgressBar'),
    inCategory('State', 'progress'),
    inCategory('Behavior', 'duration'),
    iconProps('leadingVisual'),
    noControl('children'),
  ),
  args: { children: <Toast.Title>Changes saved</Toast.Title> },
  decorators: [(Story) => <ToastProvider><Story /></ToastProvider>],
} satisfies Meta<typeof Toast>

export default meta
type Story = StoryObj<typeof meta>

const stack = { display: 'grid', gap: '0.5rem', width: '20rem' } as const
const VARIANTS: ToastVariant[] = ['info', 'success', 'warning', 'critical', 'loading']

function Trigger() {
  const toast = useToast()
  return (
    <Button onClick={() => toast.show(<Toast variant="success"><Toast.Title>Changes saved</Toast.Title></Toast>)}>Show toast</Button>
  )
}

export const Default: Story = {}
export const WithUndo: Story = {
  render: () => (
    <div style={stack}>
      <Toast variant="success">
        <Toast.Title>Job archived</Toast.Title>
        <Toast.Action leadingVisual={Undo2}>Undo</Toast.Action>
      </Toast>
    </div>
  ),
}
export const Variants: Story = {
  render: () => (
    <div style={stack}>
      {VARIANTS.map((variant) => (
        <Toast key={variant} variant={variant}>
          <Toast.Title>{variant}</Toast.Title>
        </Toast>
      ))}
    </div>
  ),
}
export const Stack: Story = { render: () => <Trigger /> }
