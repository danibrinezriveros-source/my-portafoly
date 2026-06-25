export type GalleryCategory =
  | "view"
  | "sunset"
  | "food"
  | "events"
  | "spaces";
  import { BaseEntity } from "./common";
  export interface GalleryItem
  extends BaseEntity {

  title: string;

  image: string;

  alt: string;

  category: GalleryCategory;

  featured: boolean;

  order: number;
}