export interface OpeningHours {

  days: string;

  open: string;

  close: string;
}
export interface VisitInfo {

  address: string;

  googleMapsUrl: string;

  whatsapp: string;

  phone?: string;

  hours: OpeningHours[];
}