import { z } from "zod";

const createTransaction = z.object({
  body: z
    .object({
      fromAccountId: z.string().optional().nullable(),
      toAccountId: z.string().optional().nullable(),
      categoryId: z.string().optional().nullable(),
      type: z.enum(["INCOME", "EXPENSE", "TRANSFER"], {
        required_error: "Type must be one of INCOME, EXPENSE, or TRANSFER",
      }),
      amount: z
        .number({
          required_error: "Amount is required",
        })
        .positive("Amount must be positive"),
      note: z.string().optional(),
      date: z.preprocess(
        (arg) =>
          typeof arg === "string" || arg instanceof Date ? new Date(arg) : arg,
        z.date({ required_error: "Date is required" })
      ),
    })
    .refine(
      (data) => {
        if (data.type === "INCOME")
          return !!data.toAccountId && !!data.categoryId;
        if (data.type === "EXPENSE")
          return !!data.fromAccountId && !!data.categoryId;
        if (data.type === "TRANSFER")
          return !!data.fromAccountId && !!data.toAccountId;
        return false;
      },
      {
        message: "Required fields missing based on transaction type",
        path: ["type"],
      }
    ),
});

const updateTransaction = z.object({
  body: z.object({
    fromAccountId: z.string().optional().nullable(),
    toAccountId: z.string().optional().nullable(),
    categoryId: z.string().optional().nullable(),
    type: z.enum(["INCOME", "EXPENSE", "TRANSFER"]).optional(),
    amount: z.number().positive().optional(),
    note: z.string().optional(),
    date: z
      .preprocess(
        (arg) =>
          typeof arg === "string" || arg instanceof Date ? new Date(arg) : arg,
        z.date()
      )
      .optional(),
  }),
});

export const TransactionValidationSchemas = {
  createTransaction,
  updateTransaction,
};
