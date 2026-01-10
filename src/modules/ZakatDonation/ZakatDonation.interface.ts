import { Types } from "mongoose";

export interface IZakatDonation {
  _id?: string;
  userId: Types.ObjectId;
  type: "ZAKAT" | "DONATION";
  amount: number;
  note?: string;
  date: Date;
  createdAt?: Date;
  updatedAt?: Date;
}
