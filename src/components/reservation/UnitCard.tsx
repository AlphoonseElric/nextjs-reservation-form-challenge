import Image from "next/image";

const AvailableBadge = ({ size }: { size: "sm" | "xs" }) => (
  <div
    className={`inline-flex items-center gap-[2px] w-fit rounded-pill bg-green-badge font-normal text-green ${size === "sm"
        ? "px-[6px] py-[2px] text-sm"
        : "self-start px-[6px] py-[2px] text-[10px]"
      }`}
  >
    <svg
      width={size === "sm" ? 12 : 10}
      height={size === "sm" ? 12 : 10}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2 12V7l6-5 6 5v5a1 1 0 01-1 1H3a1 1 0 01-1-1z" />
      <path d="M6 16v-5h4v5" />
    </svg>
    Disponible
  </div>
);

export default function UnitCard() {
  return (
    <div className="rounded-md border border-border p-3 md:w-[380px] md:flex-shrink-0">

      {/* ─── Desktop: vertical stack ─── */}
      <div className="hidden md:flex md:flex-col md:gap-2">
        <AvailableBadge size="sm" />

        <div className="relative h-[240px] w-full overflow-hidden rounded-md">
          <Image
            src="/images/opera-tower.png"
            alt="Opera Tower — Apartamento BP13"
            fill
            className="object-cover"
            sizes="356px"
            priority
          />
        </div>

        <div>
          <div className="text-[16px] text-text-mid">Opera Tower</div>
          <div className="font-head text-[22px] font-bold text-text-mid">
            Apartamento BP13
          </div>
        </div>

        <div className="flex gap-4">
          <span className="flex items-center gap-[3px] text-xs text-text-mid">
            <svg className="h-[15px] w-[15px]" viewBox="0 0 24 24" fill="none" stroke="#616161" strokeWidth="1.5" strokeLinecap="round">
              <path d="M3 7v10m0-3h18M21 7v10M7 10V7h4v3m2 0V7h4v3" />
            </svg>
            2
          </span>
          <span className="flex items-center gap-[3px] text-xs text-text-mid">
            <svg className="h-[15px] w-[15px]" viewBox="0 0 24 24" fill="none" stroke="#616161" strokeWidth="1.5" strokeLinecap="round">
              <path d="M4 12h16v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5zM6 12V8a2 2 0 012-2h1a2 2 0 012 2v4" />
            </svg>
            2
          </span>
          <span className="flex items-center gap-[3px] text-xs text-text-mid">
            <svg className="h-[15px] w-[15px]" viewBox="0 0 24 24" fill="none" stroke="#616161" strokeWidth="1.5" strokeLinecap="round">
              <rect x="4" y="4" width="16" height="16" rx="1" />
              <line x1="4" y1="4" x2="20" y2="20" />
            </svg>
            78 mt²
          </span>
        </div>

        <div className="rounded-md bg-green-bg px-4 py-3">
          <div className="text-[16px] text-green">Precio</div>
          <div className="font-head text-[36px] font-bold leading-[1.1] text-green">
            $295,000
          </div>
        </div>
      </div>

      {/* ─── Mobile: 2-col grid ─── */}
      {/*
        Col 1 (110px): image spans row 1 + row 2
        Col 2: row 1 = badge, row 2 = details
        gap-y-[41px] = Figma itemSpacing between badge and details block
      */}
      <div className="md:hidden grid grid-cols-[114px_1fr] gap-x-3 gap-y-[41px]">
        {/* Image — spans both rows */}
        <div className="relative row-span-2 overflow-hidden rounded-md">
          <Image
            src="/images/opera-tower.png"
            alt="Opera Tower — Apartamento BP13"
            fill
            className="object-cover"
            sizes="114px"
            priority
          />
        </div>

        {/* Row 1 col 2: badge */}
        <AvailableBadge size="xs" />

        {/* Row 2 col 2: details */}
        <div className="flex flex-col">
          <div className="text-[10px] font-normal text-text-mid">Opera Tower</div>
          <div className="font-head text-sm font-semibold text-text-mid">
            Apartamento BP13
          </div>
          <div className="mt-1 font-head text-xl font-bold text-green">
            $295,000
          </div>
        </div>
      </div>

    </div>
  );
}
