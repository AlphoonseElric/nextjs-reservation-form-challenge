export interface ReservationFormData {
  firstName: string;
  lastName: string;
  documentType: string;
  documentNumber: string;
  email: string;
  phone: string;
  verificationMethod: "whatsapp" | "sms";
  termsAccepted: boolean;
}
