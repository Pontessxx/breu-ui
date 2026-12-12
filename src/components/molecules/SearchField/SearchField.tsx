import { Search, X } from "lucide-react";
import { useId, useRef } from "react";
import "./SearchField.scss";

type SearchFieldProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** Nome do campo. Vai para leitores de tela e, com `showLabel`, também aparece acima do campo. */
  label: string;
  /** Mostra o rótulo na tela. Use quando a busca é o assunto do bloco; no menu lateral, fica só para leitores de tela. */
  showLabel?: boolean;
};

export function SearchField({
  value,
  onChange,
  placeholder,
  label,
  showLabel = false,
}: SearchFieldProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const clear = () => {
    onChange("");
    inputRef.current?.focus();
  };

  return (
    <div className="search-field">
      {showLabel && (
        <label className="search-field__label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className="search-field__control">
        <Search className="search-field__icon" aria-hidden="true" />
        <input
          id={id}
          ref={inputRef}
          className={`search-field__input${value ? ' search-field__input--clearable' : ''}`}
          type="search"
          value={value}
          placeholder={placeholder}
          aria-label={showLabel ? undefined : label}
          onChange={(event) => onChange(event.target.value)}
        />
        {value && (
          <button
            type="button"
            className="search-field__clear"
            aria-label="Clear search"
            onClick={clear}
          >
            <X className="search-field__clear-icon" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
