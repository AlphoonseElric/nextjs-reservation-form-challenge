"use client";

import { useReservation } from "@/hooks/useReservation";
import UnitCard from "@/components/reservation/UnitCard";
import ReservationForm from "@/components/reservation/ReservationForm";

export default function PreReservaContent() {
  const { submitReservation, isSubmitting } = useReservation();

  return (
    <main className="flex gap-6 px-[120px] py-6 max-md:flex-col max-md:gap-[10px] max-md:px-4 max-md:py-3">
      <UnitCard />
      <ReservationForm
        isSubmitting={isSubmitting}
        onSubmit={submitReservation}
      />
    </main>
  );
}
