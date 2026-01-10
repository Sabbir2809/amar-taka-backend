import { Types } from "mongoose";

export interface ICategory {
  _id?: string;
  name: string;
  iconUrl: string;
  type: "INCOME" | "EXPENSE";
  status: boolean;
  createdBy: Types.ObjectId | null;
  createdAt?: Date;
  updatedAt?: Date;
}
