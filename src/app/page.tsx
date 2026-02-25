import Link from "next/link";
import { IconHome, IconArrowRight } from "@tabler/icons-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Propi — Encuentra tu hogar ideal",
  description:
    "Plataforma inmobiliaria para comprar, alquilar y reservar propiedades en El Salvador.",
};

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-60px)] max-w-3xl flex-col items-center justify-center px-6 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-green">
        <IconHome size={32} color="white" stroke={2} />
      </div>

      <h1 className="mb-3 text-3xl font-extrabold text-text md:text-4xl">
        Bienvenido a Propi
      </h1>

      <p className="mb-8 max-w-md text-base text-text-muted">
        Tu plataforma inmobiliaria de confianza. Encuentra, reserva y asegura tu
        próximo hogar de forma rápida y segura.
      </p>

      <Link
        href="/pre-reservation"
        className="inline-flex items-center gap-2 rounded-lg bg-green px-6 py-3 text-[15px] font-bold text-white no-underline transition-colors hover:bg-green-hover"
      >
        Pre Reservar una unidad
        <IconArrowRight size={18} />
      </Link>
    </main>
  );
}
