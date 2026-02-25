"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { IconCircleCheck } from "@tabler/icons-react";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import PhoneInput from "@/components/ui/PhoneInput";
import RadioCard from "@/components/ui/RadioCard";
import Checkbox from "@/components/ui/Checkbox";
import Button from "@/components/ui/Button";
import { ReservationFormData } from "@/types/reservation";

const schema = yup.object({
  firstName: yup
    .string()
    .required("El nombre es obligatorio")
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/, "Solo se permiten letras"),
  lastName: yup
    .string()
    .required("El apellido es obligatorio")
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/, "Solo se permiten letras"),
  documentType: yup
    .string()
    .required("Selecciona un tipo de documento")
    .notOneOf([""], "Selecciona un tipo de documento"),
  documentNumber: yup
    .string()
    .required("El número de documento es obligatorio")
    .when("documentType", ([documentType], s) => {
      if (documentType === "DUI")
        return s.matches(/^\d{8}-\d$/, "Formato inválido (ej. 04737099-1)");
      if (documentType === "NIT")
        return s.matches(
          /^(\d{4}-\d{6}-\d{3}-\d|\d{8}-\d)$/,
          "Formato inválido (ej. 0614-200590-101-5 o 04737099-1)"
        );
      if (documentType === "Pasaporte")
        return s.matches(/^[A-Z]\d{8}$/, "Formato inválido (ej. A04737099)");
      return s;
    }),
  email: yup
    .string()
    .required("El correo electrónico es obligatorio")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Ingresa un correo electrónico válido"
    ),
  phone: yup
    .string()
    .required("El número de teléfono es obligatorio")
    .matches(/^\d{4}\s\d{4}$/, "Ingresa 8 dígitos (ej. 7755 8432)"),
  verificationMethod: yup
    .string()
    .oneOf(["whatsapp", "sms"] as const)
    .required("Selecciona un método de verificación"),
  termsAccepted: yup
    .boolean()
    .oneOf([true], "Debes aceptar los términos y condiciones")
    .required(),
});

const documentOptions = [
  { value: "", label: "Seleccionar" },
  { value: "DUI", label: "DUI" },
  { value: "Pasaporte", label: "Pasaporte" },
  { value: "NIT", label: "NIT" },
];

const WhatsAppIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366">
    <path d="M12 2C6.48 2 2 6.48 2 12c0 1.77.46 3.45 1.32 4.95L2 22l5.16-1.34A9.96 9.96 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm5.46 14.12c-.23.64-1.34 1.23-1.84 1.3-.46.07-1.05.1-1.7-.11-.65-.21-1.1-.47-1.53-.57-2.69-1.16-4.45-3.87-4.58-4.05-.14-.18-1.1-1.46-1.1-2.79 0-1.33.69-1.99.94-2.26.25-.27.54-.34.72-.34h.52c.17 0 .39-.06.61.47.23.54.77 1.87.84 2 .07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.28-.12.55.16.27.72 1.18 1.54 1.92 1.06.95 1.95 1.24 2.23 1.38.27.14.43.12.59-.07.16-.18.69-.8.87-1.07.18-.27.36-.23.61-.14.25.09 1.58.75 1.85.88.27.14.46.2.52.32.07.11.07.64-.16 1.28z" />
  </svg>
);

const SmsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#424242" strokeWidth="1.5" strokeLinecap="round">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

const LockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#616161" strokeWidth="1.5" strokeLinecap="round" style={{ flexShrink: 0, marginTop: 1 }}>
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0110 0v4" />
  </svg>
);

interface ReservationFormProps {
  isSubmitting: boolean;
  onSubmit: (data: ReservationFormData) => Promise<void>;
}

function formatDocumentNumber(value: string, type: string): string {
  if (type === "DUI") {
    // ########-# → 8 digits + dash + 1 digit
    const digits = value.replace(/\D/g, "").slice(0, 9);
    if (digits.length <= 8) return digits;
    return `${digits.slice(0, 8)}-${digits.slice(8)}`;
  }
  if (type === "NIT") {
    // Accepts either full NIT (####-######-###-#) or DUI-style (########-#)
    // Let the user type the dashes; only strip disallowed chars and limit length
    return value.replace(/[^0-9-]/g, "").slice(0, 17);
  }
  if (type === "Pasaporte") {
    // A######## → 1 letter + 8 digits
    let result = "";
    const upper = value.toUpperCase();
    for (const char of upper) {
      if (result.length === 0 && /[A-Z]/.test(char)) result += char;
      else if (result.length >= 1 && /\d/.test(char) && result.length < 9)
        result += char;
    }
    return result;
  }
  return value;
}

function formatPhone(value: string): string {
  // XXXX XXXX — max 8 digits with space after 4
  const digits = value.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 4) return digits;
  return `${digits.slice(0, 4)} ${digits.slice(4)}`;
}

export default function ReservationForm({ isSubmitting, onSubmit }: ReservationFormProps) {
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ReservationFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      firstName: "",
      lastName: "",
      documentType: "",
      documentNumber: "",
      email: "",
      phone: "",
      verificationMethod: "whatsapp",
      termsAccepted: false,
    },
  });

  const verificationMethod = watch("verificationMethod");
  const documentType = watch("documentType");

  // Clear document number when document type changes
  useEffect(() => {
    setValue("documentNumber", "");
  }, [documentType, setValue]);

  // Auto-hide success message after 3 seconds
  useEffect(() => {
    if (!showSuccessMessage) return;
    const timer = setTimeout(() => setShowSuccessMessage(false), 3000);
    return () => clearTimeout(timer);
  }, [showSuccessMessage]);

  const handleFormSubmit = async (data: ReservationFormData) => {
    await onSubmit(data);
    setShowSuccessMessage(true);
    reset();
  };

  // Destructure to intercept onChange for custom formatting
  const { onChange: docOnChange, ...docRest } = register("documentNumber");
  const { onChange: phoneOnChange, ...phoneRest } = register("phone");

  const documentPlaceholder =
    documentType === "DUI"
      ? "04737099-1"
      : documentType === "NIT"
      ? "0614-200590-101-5 o 04737099-1"
      : documentType === "Pasaporte"
      ? "A04737099"
      : "Número de documento";

  return (
    <div className="flex flex-1 flex-col gap-[29px] pt-4 max-md:gap-4 max-md:pt-0">
      {showSuccessMessage && (
        <div className="flex items-center gap-3 rounded-md border border-green bg-green-bg p-4">
          <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green">
            <IconCircleCheck size={16} className="text-white" />
          </div>
          <div>
            <p className="font-head text-sm font-semibold text-green">¡Reserva confirmada!</p>
            <p className="text-xs text-green">Tu pre-reserva ha sido registrada exitosamente.</p>
          </div>
        </div>
      )}

      <div>
        <h2 className="font-head text-[22px] font-bold text-text-main max-md:text-lg">
          Información personal
        </h2>
        <p className="mt-[2px] text-base text-text-main max-md:text-sm">
          Completa los datos para continuar con la reserva
        </p>
      </div>

      <form className="flex flex-col gap-4 max-md:gap-3" onSubmit={handleSubmit(handleFormSubmit)}>
        <div className="flex gap-3 max-md:gap-2 max-md:flex-col">
          <Input label="Nombre" placeholder="Hugo" error={errors.firstName?.message} {...register("firstName")} />
          <Input label="Apellido" placeholder="Barrientos" error={errors.lastName?.message} {...register("lastName")} />
        </div>

        <div className="flex gap-3 max-md:gap-2 max-md:flex-col">
          <Select
            label="Tipo de documento"
            options={documentOptions}
            error={errors.documentType?.message}
            value={documentType}
            onValueChange={(val) => setValue("documentType", val, { shouldValidate: true })}
          />
          <Input
            label="N° de documento"
            placeholder={documentPlaceholder}
            error={errors.documentNumber?.message}
            {...docRest}
            onChange={(e) => {
              e.target.value = formatDocumentNumber(e.target.value, documentType);
              docOnChange(e);
            }}
          />
        </div>

        <Input label="Correo electrónico" placeholder="hugo.barrientos@email.com" error={errors.email?.message} {...register("email")} />

        <PhoneInput
          label="Número de teléfono"
          placeholder="7755 8432"
          error={errors.phone?.message}
          {...phoneRest}
          onChange={(e) => {
            e.target.value = formatPhone(e.target.value);
            phoneOnChange(e);
          }}
        />

        <div className="flex flex-col gap-1">
          <label className="text-base font-normal text-text-main max-md:text-xs">
            Verificar número de teléfono por
          </label>
          <div className="flex flex-col gap-3">
            <RadioCard icon={<WhatsAppIcon />} label="WhatsApp" selected={verificationMethod === "whatsapp"} onClick={() => setValue("verificationMethod", "whatsapp")} />
            <RadioCard icon={<SmsIcon />} label="Mensaje de texto" selected={verificationMethod === "sms"} onClick={() => setValue("verificationMethod", "sms")} />
          </div>
        </div>

        <Checkbox error={errors.termsAccepted?.message} {...register("termsAccepted")} />

        <Button type="submit" isLoading={isSubmitting}>
          Confirmar reserva
        </Button>

        <div className="flex items-start gap-1 rounded-sm bg-bg-light px-3 py-2">
          <LockIcon />
          <span className="text-xs leading-[1.4] text-text-mid max-md:text-[10px]">
            Tus datos están protegidos y encriptados. Solo serán utilizados para procesar tu prereserva
          </span>
        </div>
      </form>
    </div>
  );
}
