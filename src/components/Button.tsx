import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "neutral" | "subdued";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: "",
  neutral: " btn--neutral",
  subdued: " btn--subdued",
};

export function Button({ variant = "primary", className = "", type = "button", ...rest }: ButtonProps) {
  return <button type={type} className={`btn${VARIANT_CLASS[variant]} ${className}`.trim()} {...rest} />;
}
