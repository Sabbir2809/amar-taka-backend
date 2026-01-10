import { Schema, model } from "mongoose";
import { ITransaction } from "./Transaction.interface";

const transactionSchema = new Schema<ITransaction>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },

    // Income & Expense থেকে ব্যবহার হবে, Transfer এর জন্য fromAccountId & toAccountId
    fromAccountId: {
      type: Schema.Types.ObjectId,
      ref: "Account",
      default: null,
    },
    toAccountId: { type: Schema.Types.ObjectId, ref: "Account", default: null },

    // Income & Expense এর জন্য category
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", default: null },

    type: {
      type: String,
      enum: ["INCOME", "EXPENSE", "TRANSFER"],
      required: true,
    },
    amount: { type: Number, required: true },
    note: { type: String },
    date: { type: Date, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Optional: validation logic for different transaction types
transactionSchema.pre("save", function (next) {
  if (this.type === "INCOME" && !this.toAccountId) {
    return next(new Error("Income must have a toAccountId"));
  }
  if (this.type === "EXPENSE" && !this.fromAccountId) {
    return next(new Error("Expense must have a fromAccountId"));
  }
  if (this.type === "TRANSFER" && (!this.fromAccountId || !this.toAccountId)) {
    return next(
      new Error("Transfer must have both fromAccountId and toAccountId")
    );
  }
  next();
});

export const Transaction = model<ITransaction>(
  "Transaction",
  transactionSchema
);
