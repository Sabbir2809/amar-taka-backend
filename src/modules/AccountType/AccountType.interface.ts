import { Types } from "mongoose";

export interface IAccountType {
  _id?: string;
  name: string;
  type: "BANK" | "WALLET" | "CASH";
  iconUrl: string;
  status: boolean;
  createdBy: Types.ObjectId | null;
  createdAt?: Date;
  updatedAt?: Date;
}
