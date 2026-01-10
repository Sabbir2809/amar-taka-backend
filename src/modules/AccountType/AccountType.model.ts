import mongoose from "mongoose";
import { IAccountType } from "./AccountType.interface";

const accountTypeSchema = new mongoose.Schema<IAccountType>(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ["BANK", "WALLET", "CASH"], required: true },
    iconUrl: { type: String, required: true },
    status: { type: Boolean, default: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true, versionKey: false }
);

export const AccountType = mongoose.model<IAccountType>(
  "AccountType",
  accountTypeSchema
);
