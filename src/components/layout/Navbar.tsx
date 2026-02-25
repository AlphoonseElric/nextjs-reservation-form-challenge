"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconChevronDown, IconMenu2, IconUser } from "@tabler/icons-react";

export default function Navbar() {
  const pathname = usePathname();
  const isPreReservation = pathname === "/pre-reservation";

  return (
    <nav
      className={`flex items-center gap-12 border-b border-border bg-white px-5 py-6 ${isPreReservation ? "max-md:hidden" : ""
        }`}
    >
      {/* Logo */}
      <Link
        href="/"
        className="flex items-center gap-[6px] font-head text-xl font-bold text-green no-underline"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" className="fill-green">
          <path d="M12 3L2 9.5V20a1 1 0 001 1h7v-6h4v6h7a1 1 0 001-1V9.5L12 3z" />
        </svg>
        <span className="max-md:hidden">Propi</span>
      </Link>

      {/* Nav links — hidden on mobile */}
      <div className="flex gap-9 max-md:hidden">
        <Link
          href="#"
          className="inline-flex items-center gap-[3px] font-head text-sm font-medium tracking-[-0.5px] text-text-dark no-underline"
        >
          Compra en planos <IconChevronDown size={10} stroke={1.5} />
        </Link>
        <Link
          href="#"
          className="inline-flex items-center gap-[3px] font-head text-sm font-medium tracking-[-0.5px] text-text-dark no-underline"
        >
          Compra inmediata <IconChevronDown size={10} stroke={1.5} />
        </Link>
        <Link
          href="#"
          className="inline-flex items-center gap-[3px] font-head text-sm font-medium tracking-[-0.5px] text-text-dark no-underline"
        >
          Alquiler <IconChevronDown size={10} stroke={1.5} />
        </Link>
      </div>

      {/* Right side */}
      <div className="ml-auto flex items-center gap-3">
        {/* Country selector */}
        <div className="inline-flex cursor-pointer items-center gap-1 rounded-pill border border-border bg-white px-3 py-2 text-[13px] text-text-dark max-md:hidden">
          🇸🇻 El Salvador
          <IconChevronDown size={10} stroke={1.5} />
        </div>

        {/* Avatar */}
        <div className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-gradient-to-br from-[#9b7fe8] to-[#5ba8d4]">
          <IconUser size={18} color="white" />
        </div>

        {/* Hamburger */}
        <button className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center text-text-dark">
          <IconMenu2 size={20} stroke={2} />
        </button>
      </div>
    </nav>
  );
}
