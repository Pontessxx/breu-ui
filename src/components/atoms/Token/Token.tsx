import { X } from 'lucide-react'
import type { MouseEvent } from 'react'
import './Token.scss'

type TokenProps = {
  /** O texto do token. Também nomeia o botão de remover. */
  children: string
  /** Mostra o botão de remover e roda ao clicar nele. Sem isso, o token só informa. */
  onRemove?: (event: MouseEvent<HTMLButtonElement>) => void
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

/** Uma pílula com um valor escolhido. Com `onRemove`, ganha um × para tirá-lo. */
export function Token({ children, onRemove, size = 'md' }: TokenProps) {
  return (
    <span className={`token token--${size}`}>
      <span className="token__text">{children}</span>
      {onRemove && (
        <button type="button" className="token__remove" aria-label={`Remove ${children}`} onClick={onRemove}>
          <X className="token__icon" aria-hidden="true" />
        </button>
      )}
    </span>
  )
}
