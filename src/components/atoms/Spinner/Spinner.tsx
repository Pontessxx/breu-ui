import './Spinner.scss'

type SpinnerProps = {
  /** Tamanho do anel. Segue os ícones: `sm` 1rem, `md` 1.25rem, `lg` 1.5rem, `xl` 2.5rem. */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** Texto lido por leitores de tela. Seja específico: "Loading status checks". */
  label?: string
}

/** Indicador indeterminado. Usa a cor do texto em volta (`currentColor`). */
export function Spinner({ size = 'sm', label = 'Loading' }: SpinnerProps) {
  return <span className={`spinner spinner--${size}`} role="img" aria-label={label} />
}
