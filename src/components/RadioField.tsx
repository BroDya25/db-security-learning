export type RadioState = "default" | "selected" | "correct" | "incorrect";

interface RadioFieldProps {
  label: string;
  state: RadioState;
  disabled?: boolean;
  onSelect: () => void;
}

export function RadioField({ label, state, disabled = false, onSelect }: RadioFieldProps) {
  const checked = state !== "default";
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      className={`radio-field${state === "default" ? "" : ` is-${state}`}`}
      disabled={disabled}
      onClick={onSelect}
    >
      <span className="radio-field__dot" aria-hidden="true" />
      <span className="radio-field__label">{label}</span>
    </button>
  );
}
