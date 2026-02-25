import { forwardRef, InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, ...props }, ref) => {
    return (
      <div className="flex flex-1 flex-col gap-1">
        <label className="text-base font-normal text-text-main max-md:text-xs">
          {label}
        </label>
        <input
          ref={ref}
          className={`w-full rounded-sm border px-3 py-[10px] font-body text-base text-text-hint outline-none transition-colors placeholder:text-text-hint max-md:py-2 max-md:text-xs ${
            error ? "border-red-500" : "border-border focus:border-green"
          }`}
          {...props}
        />
        {error && (
          <p className="flex items-center gap-1 text-xs text-red-500">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" style={{ flexShrink: 0 }}>
              <circle cx="6" cy="6" r="5" />
              <line x1="6" y1="3.5" x2="6" y2="6.5" />
              <circle cx="6" cy="8.5" r="0.5" fill="currentColor" stroke="none" />
            </svg>
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
