import { BaseEntity } from "./common";
export interface Experience
  extends BaseEntity {

  title: string;

  description: string;

  image: string;

  icon?: string;

  order: number;

  active: boolean;
}