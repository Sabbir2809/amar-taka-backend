import { z } from "zod";

const createAccountType = z.object({
  body: z.object({
    name: z
      .string({ required_error: "Name is required" })
      .min(1, "Name cannot be empty"),
    type: z.enum(["BANK", "WALLET", "CASH"], {
      required_error: "Type must be one of 'BANK', 'WALLET', or 'CASH'",
    }),
  }),
});

const updateAccountType = z.object({
  body: z.object({
    name: z.string().min(1).optional(),
    type: z.enum(["BANK", "WALLET", "CASH"]).optional(),
  }),
});

export const AccountTypeValidationSchemas = {
  createAccountType,
  updateAccountType,
};
