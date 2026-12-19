import { Search, X } from "lucide-react";
import { useId, useRef } from "react";
import "./SearchField.scss";

type SearchFieldProps = {
  /** The text of the field. The consumer keeps this state. */
  value: string;
  /** Called with the new text, on typing and on clearing. */
  onChange: (value: string) => void;
  /** An example of what to search for. It does not replace the label. */
  placeholder?: string;
  /** Name of the field. It goes to screen readers and, with `showLabel`, also appears above the field. */
  label: string;
  /** Shows the label on screen. Use it when search is the subject of the block; in the side menu, it stays for screen readers only. */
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
