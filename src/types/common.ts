export type ID = string;

export type Status =
  | "draft"
  | "published"
  | "archived";

export interface BaseEntity {
  id: ID;
  createdAt: string;
  updatedAt: string;
}