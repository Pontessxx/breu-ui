import { Search } from 'lucide-react'
import './SearchField.scss'

type SearchFieldProps = {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  /** Nome para leitores de tela. */
  label: string
}

export function SearchField({ value, onChange, placeholder, label }: SearchFieldProps) {
  return (
    <div className="search-field">
      <Search className="search-field__icon" aria-hidden="true" />
      <input
        className="search-field__input"
        type="search"
        value={value}
        placeholder={placeholder}
        aria-label={label}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
