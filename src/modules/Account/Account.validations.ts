import { z } from "zod";

const createAccount = z.object({
  body: z.object({
    accountTypeId: z.string({
      required_error: "Account Type ID is required",
    }),
    initialAmount: z
      .number()
      .min(0, "Initial amount must be zero or positive")
      .optional()
      .default(0),
  }),
});

const updateAccount = z.object({
  body: z.object({
    accountTypeId: z.string().optional(),
    initialAmount: z.number().min(0).optional(),
  }),
});

export const AccountValidationSchemas = {
  createAccount,
  updateAccount,
};
