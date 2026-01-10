import mongoose, { Schema } from "mongoose";
import { IAccount } from "./Account.interface";

const AccountSchema = new mongoose.Schema<IAccount>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    accountTypeId: {
      type: Schema.Types.ObjectId,
      ref: "AccountType",
      required: true,
    },
    initialAmount: { type: Number, default: 0 },
    status: { type: Boolean, default: true },
  },
  { timestamps: true, versionKey: false }
);

export const Account = mongoose.model<IAccount>("Account", AccountSchema);
