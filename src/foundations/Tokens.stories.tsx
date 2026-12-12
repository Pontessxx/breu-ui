import type { Meta, StoryObj } from '@storybook/react-vite'
import './Tokens.scss'

const colors = [
  'bg', 'bg-subtle', 'bg-raised', 'bg-hover', 'bg-press',
  'text', 'text-secondary', 'text-muted', 'text-disabled',
  'border', 'border-control', 'track',
  'primary', 'primary-hover', 'primary-press', 'on-primary',
  'accent', 'accent-hover', 'accent-subtle', 'on-accent',
  'success', 'success-hover', 'success-subtle', 'warning', 'warning-subtle',
  'danger', 'danger-hover', 'danger-press', 'danger-subtle', 'info', 'info-subtle',
  'chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5', 'chart-6',
  'chart-income', 'chart-expense', 'chart-other', 'chart-grid', 'chart-axis',
  'scrim',
]

const types = ['display', 'h1', 'h2', 'h3', 'body-lg', 'body', 'body-sm', 'label']

const meta: Meta = { title: 'Foundations/Tokens' }

export default meta

export const Cores: StoryObj = {
  render: () => (
    <ul className="tokens">
      {colors.map((name) => (
        <li key={name}>
          <span className="tokens__swatch" style={{ background: `var(--color-${name})` }} />
          <code className="tokens__name">--color-{name}</code>
        </li>
      ))}
    </ul>
  ),
}

export const Tipografia: StoryObj = {
  render: () => (
    <div>
      {types.map((name) => (
        <p key={name} className={`tokens__type tokens__type--${name}`}>
          {name} · Do breu, só o essencial aparece 0123
        </p>
      ))}
    </div>
  ),
}
