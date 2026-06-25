import { BaseEntity } from "./common";
export interface MenuCategory
  extends BaseEntity {

  name: string;

  order: number;
}
export interface MenuItem
  extends BaseEntity {

  categoryId: string;

  name: string;

  description: string;

  price: number;

  image?: string;

  featured: boolean;

  available: boolean;
}