"use client";

import { useState } from "react";
import { ReservationFormData } from "@/types/reservation";

export function useReservation() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitReservation = async (data: ReservationFormData): Promise<void> => {
    setIsSubmitting(true);

    // 1. Preparación de la data (Payload) para el backend
    const payload = {
      ...data,
      fullName: `${data.firstName} ${data.lastName}`, // Ejemplo de transformación
      timestamp: new Date().toISOString(),
      source: "web_reservation_form"
    };

    // 2. Simulación de llamada al endpoint del backend
    // Aquí es donde realizarías el:
    // const response = await fetch('https://api.propi.com/v1/reservations', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(payload)
    // });

    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Payload enviado exitosamente:", payload);

    setIsSubmitting(false);
  };

  return { submitReservation, isSubmitting };
}
