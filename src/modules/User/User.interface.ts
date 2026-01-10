export interface IPreferences {
  language: "BN" | "EN";
  theme: "LIGHT" | "DARK";
  currencySign: string;
  currencyPosition: "START" | "END" | "NONE";
  decimalPlaces: number;
}

export interface IUser {
  _id?: string;
  name: string;
  email: string;
  password: string;
  role: "USER" | "ADMIN" | "SUPER_ADMIN";
  status: boolean;
  passwordResetToken?: string;
  passwordResetExpires?: Date;
  preferences: IPreferences;
  createdAt?: Date;
  updatedAt?: Date;
}
