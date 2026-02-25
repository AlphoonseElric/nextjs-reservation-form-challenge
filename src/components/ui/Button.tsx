import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
}

export default function Button({
  children,
  isLoading,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className="flex w-full cursor-pointer items-center justify-center gap-1 rounded-md border-none bg-green py-[14px] font-head text-sm font-semibold text-white transition-colors hover:bg-green-hover disabled:cursor-not-allowed disabled:opacity-60"
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? "Enviando..." : children}
    </button>
  );
}
