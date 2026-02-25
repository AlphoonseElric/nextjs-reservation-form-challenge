import { forwardRef, InputHTMLAttributes } from "react";

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ error, ...props }, ref) => {
    return (
      <div>
        <label className="flex cursor-pointer items-center gap-[3px] text-xs text-text-main max-md:text-[10px]">
          <input
            type="checkbox"
            ref={ref}
            className="h-[15px] w-[15px] flex-shrink-0 cursor-pointer accent-green"
            {...props}
          />
          <span>
            He leído y acepto los{" "}
            <a href="#" className="text-text-main underline">
              términos y condiciones
            </a>
          </span>
        </label>
        {error && (
          <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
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

Checkbox.displayName = "Checkbox";

export default Checkbox;
