import { CircleCheck, CircleX, CloudOff, Info, TriangleAlert } from 'lucide-react'
import type { HTMLAttributes, ReactNode } from 'react'
import type { Visual } from '../../atoms/Button/Button.tsx'
import './InlineMessage.scss'

const icons = { critical: CircleX, warning: TriangleAlert, success: CircleCheck, unavailable: CloudOff, info: Info }

export type InlineMessageVariant = keyof typeof icons

type InlineMessageProps = HTMLAttributes<HTMLDivElement> & {
  /** `critical`: erro. `warning`: risco. `success`: deu certo. `unavailable`: algo não carregou. `info`: uma nota. */
  variant: InlineMessageVariant
  /** `medium` é o padrão. `small` para lugares densos, como a validação de um campo. */
  size?: 'sm' | 'md'
  /** Outro ícone no lugar do da variante. É decorativo. */
  leadingVisual?: Visual
  children: ReactNode
}

/**
 * O resultado de uma ação, junto de onde ela aconteceu. Um erro é `role="alert"` e é anunciado na hora; o resto é
 * `role="status"`. Passe `role` se outra parte da tela já anuncia a mensagem.
 */
export function InlineMessage({ variant, size = 'md', leadingVisual, children, className = '', ...props }: InlineMessageProps) {
  const Icon = leadingVisual ?? icons[variant]

  return (
    <div
      role={variant === 'critical' ? 'alert' : 'status'}
      {...props}
      className={`inline-message inline-message--${variant} inline-message--${size} ${className}`.trim()}
    >
      <Icon className="inline-message__icon" aria-hidden="true" />
      <span>{children}</span>
    </div>
  )
}
