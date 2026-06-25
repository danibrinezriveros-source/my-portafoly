import { SeoMetadata } from "./seo";

export interface Site {
  name: string;

  tagline: string;

  description: string;

  phone: string;

  whatsapp: string;

  email: string;

  address: string;

  googleMapsUrl: string;

  instagram?: string;

  facebook?: string;

  tiktok?: string;

  seo: SeoMetadata;
}