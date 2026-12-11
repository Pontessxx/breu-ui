import './TokenAnatomy.scss'

type TokenAnatomyProps = {
  /** Cada pedaço do nome e o que ele significa. Ex.: { text: 'color', label: 'Category' } */
  parts: { text: string; label: string }[]
}

/** Um nome de token cortado em pedaços, cada um com seu rótulo embaixo. */
export function TokenAnatomy({ parts }: TokenAnatomyProps) {
  return (
    <div className="token-anatomy" role="group" aria-label={`--${parts.map((part) => part.text).join('-')}`}>
      <span className="token-anatomy__dash" aria-hidden="true">
        --
      </span>
      {parts.map((part, index) => (
        <span key={part.label} className="token-anatomy__item" aria-hidden="true">
          {index > 0 && <span className="token-anatomy__dash">-</span>}
          <span className="token-anatomy__part">
            <span className="token-anatomy__text">{part.text}</span>
            <span className="token-anatomy__label">{part.label}</span>
          </span>
        </span>
      ))}
    </div>
  )
}
