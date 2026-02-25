import PreReservaContent from "@/components/reservation/PreReservaContent";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pre Reserva tu unidad — Propi",
  description:
    "Completa tus datos personales para pre-reservar tu apartamento en Opera Tower.",
};

export default function PreReservaPage() {
  return (
    <>
      {/* Page header — desktop: horizontal | mobile: 2 rows */}
      <div className="flex flex-col gap-2 px-[120px] pt-4 max-md:px-4 max-md:pt-2 md:flex-row md:items-start">

        {/* Desktop: back button left */}
        {/* Mobile row 1: back button left + logo icon right */}
        <div className="flex items-center justify-between md:gap-2 md:justify-start">
          <Link
            href="/"
            className="flex flex-shrink-0 cursor-pointer items-center justify-center p-2 text-text-dark no-underline md:mt-[3px]"
            aria-label="Volver"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#424242" strokeWidth="2" strokeLinecap="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
          </Link>

          {/* Logo icon — visible on mobile only (32×32px) */}
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-[7px] bg-green md:hidden">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M12 3L2 9.5V20a1 1 0 001 1h7v-6h4v6h7a1 1 0 001-1V9.5L12 3z" />
            </svg>
          </div>
        </div>

        {/* Mobile row 2: title + subtitle */}
        <div>
          <h1 className="font-head text-[28px] font-bold leading-[1.2] text-black max-md:text-xl">
            Pre Reserva tu unidad
          </h1>
          <p className="mt-[2px] text-base text-text-light max-md:text-sm">
            Apartamento en Opera Tower
          </p>
        </div>
      </div>

      <PreReservaContent />
    </>
  );
}
