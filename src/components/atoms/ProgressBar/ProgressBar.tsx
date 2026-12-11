import './ProgressBar.scss'

type ProgressBarProps = {
  /** De 0 a 100. */
  value: number
  /** Nome do que está andando, lido por leitores de tela: "Uploading photos". */
  label: string
  /** Mostra a porcentagem ao lado da barra. */
  showValue?: boolean
}

/** Indicador determinado. Use quando o progresso é conhecido. */
export function ProgressBar({ value, label, showValue = true }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value))
  return (
    <div className="progress-bar">
      <div
        className="progress-bar__track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
      >
        <span className="progress-bar__fill" style={{ width: `${clamped}%` }} />
      </div>
      {showValue && <span className="progress-bar__value">{Math.round(clamped)}%</span>}
    </div>
  )
}
