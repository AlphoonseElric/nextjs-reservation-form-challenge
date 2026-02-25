import { ReactNode } from "react";

interface RadioCardProps {
  icon: ReactNode;
  label: string;
  selected: boolean;
  onClick: () => void;
}

export default function RadioCard({
  icon,
  label,
  selected,
  onClick,
}: RadioCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full cursor-pointer select-none items-center gap-2 rounded-sm border px-3 py-[10px] transition-colors ${
        selected ? "border-green bg-green-bg" : "border-border"
      }`}
    >
      <span className="flex-shrink-0">{icon}</span>
      <span className="flex-1 text-left text-sm font-medium text-text-main max-md:text-xs">
        {label}
      </span>
      {/* Radio dot */}
      <div
        className={`flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
          selected ? "border-green bg-green" : "border-border"
        }`}
      >
        {selected && (
          <div className="h-[5px] w-[5px] rounded-full bg-white" />
        )}
      </div>
    </button>
  );
}
