import { Schema, model } from "mongoose";
import { IZakatDonation } from "./ZakatDonation.interface";

const zakatDonationSchema = new Schema<IZakatDonation>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["ZAKAT", "DONATION"], required: true },
    amount: { type: Number, required: true },
    note: { type: String },
    date: { type: Date, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const ZakatDonation = model<IZakatDonation>(
  "ZakatDonation",
  zakatDonationSchema
);
