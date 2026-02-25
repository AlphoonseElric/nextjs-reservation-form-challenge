import { forwardRef, InputHTMLAttributes } from "react";
import { IconChevronDown } from "@tabler/icons-react";

interface PhoneInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(
  ({ label, error, ...props }, ref) => {
    return (
      <div className="flex flex-1 flex-col gap-1">
        <label className="text-base font-normal text-text-main max-md:text-xs">
          {label}
        </label>
        <div className="flex gap-[3px]">
          {/* Prefix — separate element per design */}
          <div className="flex flex-shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-sm border border-border bg-white px-3 py-[10px] text-sm text-text-mid max-md:px-[10px] max-md:py-2 max-md:text-xs">
            🇸🇻 +503
            <IconChevronDown size={10} stroke={1.5} />
          </div>
          <input
            ref={ref}
            className={`min-w-0 flex-1 rounded-sm border px-3 py-[10px] font-body text-base text-text-hint outline-none transition-colors placeholder:text-text-hint max-md:py-2 max-md:text-xs ${
              error ? "border-red-500" : "border-border focus:border-green"
            }`}
            {...props}
          />
        </div>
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

PhoneInput.displayName = "PhoneInput";

export default PhoneInput;
