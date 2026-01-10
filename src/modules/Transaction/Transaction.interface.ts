import { Types } from "mongoose";

export interface ITransaction {
  _id?: string;
  userId: Types.ObjectId;

  // Income এর জন্য toAccountId required, Expense এর জন্য fromAccountId required
  fromAccountId?: Types.ObjectId | null;
  toAccountId?: Types.ObjectId | null;

  // Income & Expense এর জন্য categoryId optional
  categoryId?: Types.ObjectId | null;

  type: "INCOME" | "EXPENSE" | "TRANSFER";
  amount: number;
  note?: string;
  date: Date;

  createdAt?: Date;
  updatedAt?: Date;
}
