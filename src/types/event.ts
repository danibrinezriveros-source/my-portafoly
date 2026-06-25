import { BaseEntity } from "./common";
export interface Event
  extends BaseEntity {

  title: string;

  description: string;

  image: string;

  startDate: string;

  endDate?: string;

  featured: boolean;

  active: boolean;
}