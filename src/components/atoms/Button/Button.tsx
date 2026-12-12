import type { ComponentType, ButtonHTMLAttributes, MouseEvent, ReactNode, Ref, SVGProps } from 'react'
import { Spinner } from '../Spinner/Spinner.tsx'
import './Button.scss'

/** Um ícone do lucide-react, ou qualquer componente que aceite as props de um SVG. */
export type Visual = ComponentType<SVGProps<SVGSVGElement>>

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  ref?: Ref<HTMLButtonElement>
  /** O rótulo. Um verbo e, se preciso, o objeto: "Save job", não "OK". */
  children: ReactNode
  /** `primary`: a ação principal da tela, só uma. `danger`: ação destrutiva. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  /** Altura e texto, da escala de controles. O padrão é `md`. */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** Ícone antes do rótulo. É decorativo. */
  leadingVisual?: Visual
  /** Ícone depois do rótulo. É decorativo. */
  trailingVisual?: Visual
  /** Tem cara de desativado, mas continua focável e aceita cliques. Para uma falha do sistema, como uma queda de serviço. */
  inactive?: boolean
  /** Em andamento: mostra o spinner no lugar do ícone, ignora cliques e continua focável. */
  loading?: boolean
  /** Texto lido por leitores de tela enquanto carrega, como "Saving job". Só com `loading`. */
  loadingAnnouncement?: string
  /** Ocupa a largura do contêiner. */
  block?: boolean
}

/** Botão do Breu. Medidas, cores e estados vêm do `.btn` do HTML do design system. */
export function Button({
  children,
  variant = 'secondary',
  size = 'md',
  leadingVisual: Leading,
  trailingVisual: Trailing,
  inactive = false,
  loading = false,
  loadingAnnouncement,
  block = false,
  type = 'button',
  className = '',
  onClick,
  ...props
}: ButtonProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }
  const spinnerLabel = loadingAnnouncement ?? (typeof children === 'string' ? children : 'Loading')

  return (
    <button
      type={type}
      className={`button button--${variant} button--${size}${block ? ' button--block' : ''}${inactive ? ' button--inactive' : ''}${loading ? ' button--loading' : ''} ${className}`.trim()}
      aria-busy={loading || undefined}
      onClick={handleClick}
      {...props}
    >
      {loading ? (
        <Spinner size={size === 'lg' || size === 'xl' ? 'md' : 'sm'} label={spinnerLabel} />
      ) : (
        Leading && <Leading className="button__icon" aria-hidden="true" />
      )}
      <span className="button__label">{children}</span>
      {Trailing && <Trailing className="button__icon" aria-hidden="true" />}
    </button>
  )
}
