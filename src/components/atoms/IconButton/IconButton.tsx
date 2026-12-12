import type { ButtonHTMLAttributes, MouseEvent, Ref } from 'react'
import { Spinner } from '../Spinner/Spinner.tsx'
import type { Visual } from '../Button/Button.tsx'
import '../Button/Button.scss'

export type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> & {
  ref?: Ref<HTMLButtonElement>
  /** O ícone, centrado no botão. */
  icon: Visual
  /** O nome da ação. Obrigatório: sem texto visível, é o que leitores de tela leem. Vira também a dica. */
  'aria-label': string
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** Tem cara de desativado, mas continua focável e aceita cliques. */
  inactive?: boolean
  /** Em andamento: mostra o spinner no lugar do ícone e ignora cliques. */
  loading?: boolean
}

/** Um botão só com ícone. Usa as medidas e as cores do Button; o `aria-label` é o seu nome. */
export function IconButton({
  icon: Icon,
  'aria-label': ariaLabel,
  variant = 'secondary',
  size = 'md',
  inactive = false,
  loading = false,
  type = 'button',
  className = '',
  title,
  onClick,
  ...props
}: IconButtonProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  return (
    <button
      type={type}
      className={`button button--${variant} button--${size} button--icon-only${inactive ? ' button--inactive' : ''}${loading ? ' button--loading' : ''} ${className}`.trim()}
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
      title={title ?? ariaLabel}
      onClick={handleClick}
      {...props}
    >
      {loading ? (
        <Spinner size={size === 'lg' || size === 'xl' ? 'md' : 'sm'} label={ariaLabel} />
      ) : (
        <Icon className="button__icon" aria-hidden="true" />
      )}
    </button>
  )
}
