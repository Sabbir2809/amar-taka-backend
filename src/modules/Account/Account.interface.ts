import { Types } from "mongoose";

export interface IAccount {
  _id?: string;
  userId: Types.ObjectId;
  accountTypeId: Types.ObjectId;
  initialAmount: number;
  status: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
