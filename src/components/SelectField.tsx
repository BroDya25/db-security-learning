import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

interface Option {
  id: string;
  label: string;
}

interface SelectFieldProps {
  label: string;
  placeholder: string;
  options: Option[];
  value: string | undefined;
  disabled?: boolean;
  onChange: (id: string) => void;
}

function Chevron() {
  return (
    <svg className="select-field__chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Custom listbox that mirrors the Figma "Select Field" (closed / open / selected variants). */
export function SelectField({ label, placeholder, options, value, disabled = false, onChange }: SelectFieldProps) {
  const uid = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const selected = options.find((o) => o.id === value);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (open) listRef.current?.focus();
  }, [open]);

  const openList = () => {
    setActive(Math.max(0, options.findIndex((o) => o.id === value)));
    setOpen(true);
  };

  const choose = (id: string) => {
    onChange(id);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onListKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => Math.min(options.length - 1, i + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((i) => Math.max(0, i - 1));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(options.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(options[active].id);
        break;
      case "Escape":
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  };

  return (
    <div className={`select-field${open ? " is-open" : ""}`} ref={rootRef}>
      <span className="select-field__label" id={`${uid}-label`}>
        {label}
      </span>
      <button
        type="button"
        ref={triggerRef}
        className={`select-field__control${selected ? "" : " is-placeholder"}`}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${uid}-label ${uid}-value`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={(e) => {
          if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
            e.preventDefault();
            openList();
          }
        }}
      >
        <span className="select-field__value" id={`${uid}-value`}>
          {selected ? selected.label : placeholder}
        </span>
        <Chevron />
      </button>

      {open && (
        <ul
          ref={listRef}
          className="select-field__options"
          role="listbox"
          tabIndex={-1}
          aria-labelledby={`${uid}-label`}
          aria-activedescendant={`${uid}-opt-${active}`}
          onKeyDown={onListKeyDown}
        >
          {options.map((option, i) => (
            <li
              key={option.id}
              id={`${uid}-opt-${i}`}
              role="option"
              aria-selected={option.id === value}
              className={`select-field__option${i === active ? " is-active" : ""}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(option.id)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
