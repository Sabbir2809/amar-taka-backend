import mongoose, { Schema } from "mongoose";
import { ALL_USER_ROLES } from "./User.constant";
import { IUser } from "./User.interface";

const PreferencesSchema = new mongoose.Schema({
  language: { type: String, enum: ["BN", "EN"], default: "EN" },
  theme: { type: String, enum: ["LIGHT", "DARK"], default: "LIGHT" },
  currencySign: { type: String, default: "&#x9F3;" },
  currencyPosition: {
    type: String,
    enum: ["START", "END", "NONE"],
    default: "START",
  },
  decimalPlaces: { type: Number, default: 2 },
});

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: [...ALL_USER_ROLES],
      default: "USER",
    },
    status: { type: Boolean, default: true },
    passwordResetToken: { type: String },
    passwordResetExpires: { type: Date },
    preferences: { type: PreferencesSchema, default: {} },
  },
  { timestamps: true, versionKey: false }
);

userSchema.set("toJSON", {
  transform: (_doc, ret) => {
    delete ret.password;
    delete ret.passwordResetToken;
    delete ret.passwordResetExpires;
    return ret;
  },
});

userSchema.set("toObject", {
  transform: (_doc, ret) => {
    delete ret.password;
    delete ret.passwordResetToken;
    delete ret.passwordResetExpires;
    return ret;
  },
});

export const User = mongoose.model<IUser>("User", userSchema);
