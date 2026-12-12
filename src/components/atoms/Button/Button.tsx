import type { LucideIcon } from 'lucide-react'
import type { ButtonHTMLAttributes, MouseEvent, Ref } from 'react'
import { Spinner } from '../Spinner/Spinner.tsx'
import './Button.scss'

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  ref?: Ref<HTMLButtonElement>
  /** Texto do botão: um verbo e, se preciso, o objeto. "Save job", não "OK". */
  children: string
  /** `primary`: a ação principal da tela, só uma. `danger`: ação destrutiva. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  /** Altura e texto, da escala de controles. O padrão é md. */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** Ícone antes do texto. */
  icon?: LucideIcon
  /** Mostra só o ícone. O texto vira o `aria-label`, então continua obrigatório. */
  iconOnly?: boolean
  /** Em andamento: mostra o spinner e ignora cliques, mas continua focável. */
  loading?: boolean
  /** Texto enquanto carrega, como "Saving…". Sem ele, o texto normal fica. */
  loadingText?: string
}

/** Botão do Breu. Medidas, cores e estados vêm do `.btn` do HTML do design system. */
export function Button({
  children,
  variant = 'secondary',
  size = 'md',
  icon: Icon,
  iconOnly = false,
  loading = false,
  loadingText,
  type = 'button',
  className = '',
  onClick,
  ...props
}: ButtonProps) {
  const label = loading && loadingText ? loadingText : children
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
      className={`button button--${variant} button--${size}${iconOnly ? ' button--icon-only' : ''}${loading ? ' button--loading' : ''} ${className}`.trim()}
      aria-label={iconOnly ? label : undefined}
      aria-busy={loading || undefined}
      onClick={handleClick}
      {...props}
    >
      {loading ? (
        <Spinner size={size === 'lg' || size === 'xl' ? 'md' : 'sm'} label={label} />
      ) : (
        Icon && <Icon className="button__icon" aria-hidden="true" />
      )}
      {!iconOnly && <span className="button__label">{label}</span>}
    </button>
  )
}
