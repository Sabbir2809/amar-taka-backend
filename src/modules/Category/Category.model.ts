import { model, Schema } from "mongoose";
import { ICategory } from "./Category.interface";

const categorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ["INCOME", "EXPENSE"], required: true },
    iconUrl: { type: String, required: true },
    status: { type: Boolean, default: true },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true, versionKey: false }
);

export const Category = model<ICategory>("Category", categorySchema);
